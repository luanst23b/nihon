import { expect, test, type Page } from "@playwright/test";

function trackHealthErrors(page: Page) {
  const pageErrors: string[] = [];
  const serverErrors: { url: string; status: number }[] = [];

  page.on("pageerror", (err) => {
    pageErrors.push(err.message);
  });
  page.on("response", (res) => {
    if (res.status() >= 500) {
      serverErrors.push({ url: res.url(), status: res.status() });
    }
  });

  return { pageErrors, serverErrors };
}

test.describe("Haru Japanese Core E2E Suite", () => {
  test("1. Trang chủ hiển thị số liệu học liệu và không có pageerror hay HTTP 500", async ({
    page,
  }) => {
    const { pageErrors, serverErrors } = trackHealthErrors(page);

    await page.goto("/", { waitUntil: "networkidle" });

    await expect(page.getByText("80 bài N5 → N1")).toBeVisible();
    await expect(page.getByText("8.666 từ vựng + phát âm")).toBeVisible();
    await expect(page.getByText(/956\s*ngữ pháp/).first()).toBeVisible();
    await expect(page.getByText(/2\.161\s*KanjiVG/).first()).toBeVisible();
    await expect(page.getByText("Lộ trình của bạn")).toBeVisible();
    await expect(page.getByText("Đấu trường Game Học Tiếng Nhật")).toBeVisible();

    await page.goto("/games", { waitUntil: "networkidle" });
    await expect(page.locator("h1")).toContainText(/Đấu trường Game Học Tiếng Nhật/i);
    await page.getByRole("button", { name: /Dojo Kana 46 chữ/i }).click();
    await expect(page.getByText(/Dojo 46 Ký tự Hiragana/i)).toBeVisible();

    await page.goto("/conjugation", { waitUntil: "networkidle" });
    await expect(page.locator("h1")).toContainText(/Chia thể Động từ/i);
    await expect(page.getByText(/辞書形/).first()).toBeVisible();
    await page.getByRole("button", { name: /Phòng luyện chia thể/i }).click();
    await expect(
      page.getByRole("heading", { name: /Phòng Luyện Chia Thể Chống Bẫy JLPT/i }),
    ).toBeVisible();

    await page.goto("/video", { waitUntil: "networkidle" });
    await expect(page.locator("h1")).toContainText(/Học Tiếng Nhật Qua Video/i);
    await expect(page.getByText(/Kịch bản Song ngữ & Giải thích Từng câu/i)).toBeVisible();
    await page.getByText(/Câu 02/i).first().click();
    await expect(page.getByText(/メニューを見せてください|Vて \+ ください/i).first()).toBeVisible();

    expect(pageErrors, `Unexpected page errors: ${pageErrors.join("; ")}`).toEqual([]);
    expect(
      serverErrors,
      `Unexpected 5xx responses: ${JSON.stringify(serverErrors)}`,
    ).toEqual([]);
  });

  test("2. Đăng nhập sai báo lỗi & Đăng ký/Đăng nhập STUDENT chuyển vào /courses", async ({
    page,
  }) => {
    const { pageErrors, serverErrors } = trackHealthErrors(page);
    const ts = Date.now();
    const email = `e2e-test-student-${ts}@test.local`;
    const password = "E2eStudent123!";

    // 2a. Sai mật khẩu trên /login phải hiển thị thông báo lỗi và giữ nguyên trang /login
    await page.goto("/login", { waitUntil: "networkidle" });
    await page.locator("#login-email").fill("e2e-test-nonexistent@test.local");
    await page.locator("#login-password").fill("WrongPassword999!");
    await page.getByRole("button", { name: /Đăng nhập ngay/i }).click();

    await expect(page.getByText(/Email hoặc mật khẩu không đúng/i)).toBeVisible();
    await expect(page).toHaveURL(/\/login/);

    // 2b. Đăng ký tài khoản STUDENT tạm (prefix e2e-test-) và tự chuyển vào /dashboard
    await page.goto("/register", { waitUntil: "networkidle" });
    await page.getByPlaceholder("Minh Anh").fill("E2E Hoc Vien");
    await page.getByPlaceholder("email@example.com").fill(email);
    await page
      .getByPlaceholder("Ít nhất 8 ký tự (gồm chữ cái và số)")
      .fill(password);
    await page.locator('input[type="checkbox"]').check();
    await page.getByRole("button", { name: /Đăng ký miễn phí/i }).click();

    await expect(page).toHaveURL(/\/courses/, { timeout: 20_000 });
    await expect(page.getByText(/Lộ trình chinh phục tiếng Nhật/i).first()).toBeVisible();

    expect(pageErrors).toEqual([]);
    expect(serverErrors).toEqual([]);
  });

  test("3. Kiểm tra phân quyền (RBAC): tài khoản STUDENT bị chặn khỏi /admin", async ({
    page,
  }) => {
    const { pageErrors, serverErrors } = trackHealthErrors(page);
    const ts = Date.now();
    const email = `e2e-test-rbac-${ts}@test.local`;
    const password = "E2eRbacPass123!";

    await page.goto("/register", { waitUntil: "networkidle" });
    await page.getByPlaceholder("Minh Anh").fill("E2E Student RBAC");
    await page.getByPlaceholder("email@example.com").fill(email);
    await page
      .getByPlaceholder("Ít nhất 8 ký tự (gồm chữ cái và số)")
      .fill(password);
    await page.locator('input[type="checkbox"]').check();
    await page.getByRole("button", { name: /Đăng ký miễn phí/i }).click();
    await expect(page).toHaveURL(/\/courses/, { timeout: 20_000 });

    // Middleware chuyển hướng STUDENT từ /admin/* về /dashboard
    await page.goto("/admin/users", { waitUntil: "domcontentloaded" });
    await expect(page).toHaveURL(/\/dashboard/);

    await page.goto("/admin/orders", { waitUntil: "domcontentloaded" });
    await expect(page).toHaveURL(/\/dashboard/);

    // Kiểm tra Backend API cũng trả 403 đối với token STUDENT đang đăng nhập
    const sessionRes = await page.evaluate(async () => {
      const s = await fetch("/api/auth/session").then((r) => r.json());
      const adminCall = await fetch("/api/admin/users", {
        headers: { Authorization: `Bearer ${s?.accessToken || ""}` },
      });
      return adminCall.status;
    });
    expect(sessionRes).toBe(403);

    expect(pageErrors).toEqual([]);
    expect(serverErrors).toEqual([]);
  });

  test("4. Tra cứu Từ vựng & Ngữ pháp (/search) với lịch sử, tách thể & trang Chia thể / Video / Game 3D / Kanji", async ({
    page,
  }) => {
    const { pageErrors, serverErrors } = trackHealthErrors(page);

    // 4a. Lần đầu truy cập /search (chưa có lịch sử): chỉ hiển thị thanh tra cứu, không có mục lịch sử
    await page.goto("/search", { waitUntil: "domcontentloaded" });
    await page.evaluate(() => localStorage.clear());
    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(page.locator("h1")).toContainText(/Tra cứu Từ vựng/i);
    await expect(page.getByTestId("search-history-section")).toHaveCount(0);

    // 4b. /vocabulary và /grammar tự chuyển hướng về /search
    await page.goto("/vocabulary", { waitUntil: "domcontentloaded" });
    await expect(page).toHaveURL(/\/search\?type=vocab/);
    await page.goto("/grammar", { waitUntil: "domcontentloaded" });
    await expect(page).toHaveURL(/\/search\?type=grammar/);

    // 4c. Tra động từ đã chia thể ("食べて") -> ra gốc "食べる" và nhận diện dạng chia
    await page.goto("/search", { waitUntil: "domcontentloaded" });
    const searchInput = page
      .locator('main input[placeholder*="Nhập từ vựng"]')
      .first();
    await searchInput.fill("食べて");
    await page.getByRole("button", { name: "Tra cứu", exact: true }).click();
    await expect(page.getByText("食べる").first()).toBeVisible({ timeout: 10_000 });
    await expect(page.getByText(/Phân tích hình thái/i)).toBeVisible();

    // 4d. Tra ngữ pháp mở rộng ngoài bài học cơ bản ("〜ざるを得ない")
    await searchInput.fill("〜ざるを得ない");
    await page.getByRole("button", { name: "Tra cứu", exact: true }).click();
    await expect(page.getByTestId("universal-dictionary-card")).toBeVisible({
      timeout: 10_000,
    });
    await expect(page.getByText(/Đành phải làm/i).first()).toBeVisible();

    // 4e. Quay lại /search rỗng -> hiển thị Lịch sử tra cứu đã lưu
    await page.goto("/search", { waitUntil: "domcontentloaded" });
    await expect(page.getByTestId("search-history-section")).toBeVisible();
    await expect(page.getByTestId("search-history-section")).toContainText("食べて");

    // 4f. /conjugation + Sơ đồ 5 hàng ngũ âm + Lật Thẻ 3D
    await page.goto("/conjugation", { waitUntil: "domcontentloaded" });
    await expect(page.getByText(/Sơ đồ Trục Biến Âm 5 Hàng Ngũ Âm/i)).toBeVisible();
    await page.getByRole("button", { name: /Chế độ Lật Thẻ 3D/i }).click();
    await expect(page.getByText(/Bấm để lật 3D/i).first()).toBeVisible();

    // 4g. /video (50 tập = 10 tập x 5 cấp N5-N1) + Roleplay shadowing + Tab Kiểm tra Nghe hiểu
    await page.goto("/video", { waitUntil: "domcontentloaded" });
    await expect(page.getByText("50 tập")).toBeVisible();
    await expect(page.getByTestId("video-episode-list").locator("button")).toHaveCount(10);
    await expect(page.getByText(/Đóng vai Nhập vai/i)).toBeVisible();
    await page.getByRole("button", { name: /Kiểm tra Nghe hiểu/i }).click();
    await expect(page.getByTestId("video-comprehension-quiz")).toBeVisible();

    await page.getByTestId("video-level-tab-N1").click();
    await expect(page.getByTestId("video-episode-list").locator("button")).toHaveCount(10);
    await expect(page.getByText(/Wabi-Sabi/i).first()).toBeVisible();

    // 4h. /games + Dojo Kana Lật Thẻ 3D
    await page.goto("/games?mode=kana", { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: /Lật Thẻ 3D/i }).click();
    await expect(page.getByText(/Bấm để lật 3D xem âm đọc/i)).toBeVisible();

    // 4i. /kanji + chuyển tab Kho tra cứu + lọc N3
    await page.goto("/kanji", { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Kho tra cứu" }).click();
    await page.getByRole("button", { name: "N3", exact: true }).click();
    await expect(page.getByText(/N3/).first()).toBeVisible();

    expect(pageErrors).toEqual([]);
    expect(serverErrors).toEqual([]);
  });

  test("5. Trang chi tiết bài học (Bài 01) hiển thị đầy đủ tab và nội dung ổn định", async ({
    page,
  }) => {
    const { pageErrors, serverErrors } = trackHealthErrors(page);

    await page.goto("/lessons/n5-bai-01", { waitUntil: "networkidle" });

    await expect(page.locator("h1")).toContainText(/Bài 01/i);
    await expect(page.getByText(/Sổ học tiếng Nhật của/i)).toBeVisible();
    await expect(page.getByRole("button", { name: /〇一\s*Từ vựng\s*\(46\)/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /〇二\s*Ngữ pháp\s*\(6\)/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /〇三\s*Bài tập/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /〇四\s*Chữ Hán/i })).toBeVisible();

    // Kiểm tra chế độ đóng Bìa trước / mở vở / Bút mực viết tay
    await page.getByRole("button", { name: "Bìa trước", exact: true }).click();
    await expect(page.getByText(/Bấm vào bìa để mở vở 2 trang/i)).toBeVisible();
    await page.getByRole("button", { name: "Đang mở vở (2 trang)", exact: true }).click();
    await page.getByRole("button", { name: /Bút mực viết tay/i }).click();
    await expect(page.getByText(/Bút mực đang bật/i)).toBeVisible();
    await page.getByRole("button", { name: /Đọc & Gõ chữ/i }).click();

    // Lật sang chương Từ vựng và lật trang tiếp theo bằng trang vở
    await page.getByRole("button", { name: /〇一\s*Từ vựng/i }).click();
    await expect(page.getByText(/01 · Từ vựng \(1\//)).toBeVisible();
    await page.getByRole("button", { name: /Lật trang sau/i }).click();
    await expect(page.getByText(/01 · Từ vựng \(2\//)).toBeVisible();

    await page.getByRole("button", { name: /〇二\s*Ngữ pháp/i }).click();
    await expect(page.getByText(/です/).first()).toBeVisible();
    await expect(page.getByText("Cơ bản").first()).toBeVisible();
    await expect(page.getByText("Ứng dụng").first()).toBeVisible();
    await expect(page.getByText("Nâng cao").first()).toBeVisible();

    // Kiểm tra chữ đáp án bài tập đậm rõ (không bị mờ)
    await page.getByRole("button", { name: /〇三\s*Bài tập/i }).click();
    await expect(page.getByText(/Câu 1\./)).toBeVisible();
    const firstOptColor = await page
      .locator("button")
      .filter({ hasText: "は" })
      .first()
      .evaluate((el) => getComputedStyle(el).color);
    expect(firstOptColor).not.toBe("rgb(246, 238, 219)");

    expect(pageErrors).toEqual([]);
    expect(serverErrors).toEqual([]);
  });
});

test.describe("Mobile Viewport Layout Check (390x844)", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("6. Trang chủ, Tra cứu, Kanji, Chia thể, Video, Game và Bài học không tràn khung ngang trên màn hình điện thoại", async ({
    page,
  }) => {
    const { pageErrors, serverErrors } = trackHealthErrors(page);

    for (const route of ["/", "/courses", "/placement-test", "/search", "/kanji", "/lessons/n5-bai-01", "/games", "/conjugation", "/video"]) {
      await page.goto(route, { waitUntil: "networkidle" });
      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(
        overflow.scrollWidth,
        `Horizontal overflow detected on ${route}: scrollWidth=${overflow.scrollWidth} > innerWidth=${overflow.innerWidth}`,
      ).toBeLessThanOrEqual(overflow.innerWidth);
    }

    expect(pageErrors).toEqual([]);
    expect(serverErrors).toEqual([]);
  });

  test("7. Các trang pháp lý (/about, /contact, /privacy, /terms) hiển thị chuẩn và không tràn khung trên Mobile", async ({
    page,
  }) => {
    const { pageErrors, serverErrors } = trackHealthErrors(page);

    for (const route of ["/about", "/contact", "/privacy", "/terms"]) {
      const response = await page.goto(route, { waitUntil: "networkidle" });
      expect(response?.status()).toBe(200);
      await expect(page.locator("h1").first()).toBeVisible();

      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(
        overflow.scrollWidth,
        `Horizontal overflow detected on ${route}: scrollWidth=${overflow.scrollWidth} > innerWidth=${overflow.innerWidth}`,
      ).toBeLessThanOrEqual(overflow.innerWidth);
    }

    await expect(page.locator('footer nav a[href="/about"]')).toBeVisible();
    await expect(page.locator('footer nav a[href="/privacy"]')).toBeVisible();

    expect(pageErrors).toEqual([]);
    expect(serverErrors).toEqual([]);
  });
});

test.describe("SEO Routes & Structured Data", () => {
  test("8. Kiểm tra /robots.txt, /sitemap.xml, Footer pháp lý và JSON-LD trên trang chủ", async ({
    page,
    request,
  }) => {
    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsTxt = await robotsRes.text();
    expect(robotsTxt).toContain("Disallow: /admin");
    expect(robotsTxt).toContain("Disallow: /dashboard");
    expect(robotsTxt.toLowerCase()).toContain("sitemap:");

    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapXml = await sitemapRes.text();
    expect(sitemapXml).toContain("<urlset");
    for (const expectedPath of [
      "/courses",
      "/search",
      "/grammar/practice",
      "/conjugation",
      "/video",
      "/kanji",
      "/games",
      "/about",
      "/contact",
      "/privacy",
      "/terms",
    ]) {
      expect(sitemapXml).toContain(expectedPath);
    }

    await page.goto("/", { waitUntil: "domcontentloaded" });
    const jsonLdRaw = await page
      .locator('script[type="application/ld+json"]')
      .first()
      .textContent();
    expect(jsonLdRaw).toBeTruthy();
    expect(jsonLdRaw).toContain("WebSite");
    expect(jsonLdRaw).toContain("EducationalOrganization");

    for (const legalRoute of ["/about", "/contact", "/privacy", "/terms"]) {
      const res = await page.goto(legalRoute, { waitUntil: "domcontentloaded" });
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1").first()).toBeVisible();
    }
  });
});

test.describe("Pro Sales & Lesson Gating E2E", () => {
  test("9. /pricing hiển thị 3 gói (không còn Pro Trọn Đời), mở khung thanh toán SePay/VietQR khi đã đăng nhập", async ({
    page,
  }) => {
    const { pageErrors, serverErrors } = trackHealthErrors(page);

    // 9a. Guest view /pricing: đúng 3 gói, không có Pro Trọn Đời, điều hướng /login?callbackUrl=/pricing
    await page.goto("/pricing", { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { name: "Haru Free" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Pro 1 Tháng" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Pro 1 Năm" })).toBeVisible();
    await expect(page.getByText(/Pro Trọn Đời/i)).toHaveCount(0);
    await expect(page.getByText(/1\.490\.000/)).toHaveCount(0);
    await expect(
      page.locator('a[href="/login?callbackUrl=/pricing"]').first(),
    ).toBeVisible();

    // 9b. Đăng ký STUDENT tạm và quay lại /pricing -> bấm nâng cấp mở modal SePay VietQR
    const ts = Date.now();
    const email = `e2e-test-pricing-${ts}@test.local`;
    await page.goto("/register?callbackUrl=%2Fpricing", {
      waitUntil: "networkidle",
    });
    await page.getByPlaceholder("Minh Anh").fill("E2E Pricing User");
    await page.getByPlaceholder("email@example.com").fill(email);
    await page
      .getByPlaceholder("Ít nhất 8 ký tự (gồm chữ cái và số)")
      .fill("E2ePricing123!");
    await page.locator('input[type="checkbox"]').check();
    await page.getByRole("button", { name: /Đăng ký miễn phí/i }).click();

    await expect(page).toHaveURL(/\/pricing/, { timeout: 20_000 });
    await page.getByRole("button", { name: /Nâng cấp Pro 1 Tháng/i }).click();

    await expect(
      page.getByText(/Quét mã VietQR để chuyển khoản/i),
    ).toBeVisible({ timeout: 15_000 });
    await expect(page.locator('img[alt="VietQR Payment"]')).toBeVisible();
    await expect(page.getByText(/NIHON-[A-Z0-9]+/).first()).toBeVisible();

    // 9c. Kiểm tra API từ chối PRO_LIFETIME với HTTP 400
    const lifetimeRejection = await page.evaluate(async () => {
      const s = await fetch("/api/auth/session").then((r) => r.json());
      const res = await fetch("/api/billing/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${s?.accessToken || ""}`,
        },
        body: JSON.stringify({ planCode: "PRO_LIFETIME", paymentMethod: "VIETQR" }),
      });
      return { status: res.status, body: await res.json() };
    });
    expect(lifetimeRejection.status).toBe(400);
    expect(JSON.stringify(lifetimeRejection.body)).toContain(
      "Gói Pro Trọn Đời đã ngừng cung cấp",
    );

    expect(pageErrors).toEqual([]);
    expect(serverErrors).toEqual([]);
  });

  test("10. Tài khoản Free học được Bài 01 N5 và thấy màn hình khóa yêu cầu Pro ở Bài 04 N5", async ({
    page,
  }) => {
    const { pageErrors, serverErrors } = trackHealthErrors(page);
    const ts = Date.now();
    const email = `e2e-test-gate-${ts}@test.local`;

    await page.goto("/register", { waitUntil: "networkidle" });
    await page.getByPlaceholder("Minh Anh").fill("E2E Free Gate");
    await page.getByPlaceholder("email@example.com").fill(email);
    await page
      .getByPlaceholder("Ít nhất 8 ký tự (gồm chữ cái và số)")
      .fill("E2eGatePass123!");
    await page.locator('input[type="checkbox"]').check();
    await page.getByRole("button", { name: /Đăng ký miễn phí/i }).click();
    await expect(page).toHaveURL(/\/courses/, { timeout: 20_000 });

    // /courses hiển thị banner nâng cấp Pro
    await page.goto("/courses", { waitUntil: "networkidle" });
    await expect(
      page.getByText(/Miễn phí 3 bài N5 đầu tiên/i),
    ).toBeVisible();

    // Bài 01 mở khóa đầy đủ
    await page.goto("/lessons/n5-bai-01", { waitUntil: "networkidle" });
    await expect(page.getByText("MIỄN PHÍ").first()).toBeVisible();
    await page.getByRole("button", { name: /〇二\s*Ngữ pháp/i }).click();
    await expect(page.getByText(/です/).first()).toBeVisible();

    // Bài 04 bị khóa Pro cho tài khoản Free
    await page.goto("/lessons/n5-bai-04", { waitUntil: "networkidle" });
    await expect(page.getByText(/KHÓA PRO · XEM TRƯỚC/i)).toBeVisible();
    await expect(page.getByText(/Bài 04 thuộc gói Haru Pro/i)).toBeVisible();
    await page.getByRole("button", { name: /〇二\s*Ngữ pháp/i }).click();
    await expect(
      page.getByText(/Bạn đã sẵn sàng học sâu hơn/i),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: /Nâng cấp Haru Pro/i }).first(),
    ).toBeVisible();

    expect(pageErrors).toEqual([]);
    expect(serverErrors).toEqual([]);
  });

  test("11. Modal Test 4 Kỹ năng to giữa màn hình: tắt sẽ vào Trang chủ; làm xong (25 câu + Viết/Nói) đồng bộ N4 & đăng nhập lại vào thẳng Trang chủ", async ({
    page,
    browser,
  }) => {
    const { pageErrors, serverErrors } = trackHealthErrors(page);
    const ts = Date.now();
    const email = `e2e-test-place-${ts}@test.local`;
    const dismissEmail = `e2e-test-dismiss-${ts}@test.local`;

    await page.goto("/register", { waitUntil: "domcontentloaded" });
    await page.getByPlaceholder("Minh Anh").fill("E2E Placement User");
    await page.getByPlaceholder("email@example.com").fill(email);
    await page
      .getByPlaceholder("Ít nhất 8 ký tự (gồm chữ cái và số)")
      .fill("E2ePlace123!");
    await page.locator('input[type="checkbox"]').check();
    await page.getByRole("button", { name: /Đăng ký miễn phí/i }).click();

    await expect(page).toHaveURL(/\/courses/, { timeout: 20_000 });

    // Modal Test 4 Kỹ năng hiện to ngay giữa màn hình (role=dialog)
    const notice = page.getByTestId("placement-test-notification");
    await expect(notice).toBeVisible({ timeout: 10_000 });
    await expect(notice).toHaveAttribute("role", "dialog");
    await notice.getByRole("link", { name: /Làm Test 4 Kỹ năng/i }).click();
    await expect(page).toHaveURL(/\/placement-test/);

    // Kiểm tra bộ câu hỏi mở rộng (25 câu trắc nghiệm + Viết/Nói) & trả lời N5 + N4
    await expect(
      page.getByRole("heading", { name: /Kiểm tra Trình độ Tiếng Nhật 4 Kỹ năng/i }),
    ).toBeVisible();
    await expect(page.getByText("0/25 câu")).toBeVisible();
    await page.getByRole("button", { name: "で", exact: true }).first().click();
    await page.getByRole("button", { name: "たべませんでした", exact: true }).click();
    await page.getByRole("button", { name: "むずかしくなかったです", exact: true }).click();
    await page.getByRole("button", { name: "に", exact: true }).nth(1).click();
    await page.getByRole("button", { name: "みよう", exact: true }).click();
    await page.getByRole("button", { name: "が 話せる", exact: true }).click();
    await page.getByRole("button", { name: "なければなりません", exact: true }).click();

    await page.getByRole("button", { name: /2\. Đọc hiểu/i }).first().click();
    await page.getByRole("button", { name: /Không cần mua cơm trưa/i }).click();
    await page.getByRole("button", { name: /Đi xe đạp lúc 7 giờ 30/i }).click();
    await page.getByRole("button", { name: /Đổi sang Thứ Năm hoặc Thứ Sáu/i }).click();
    await page.getByRole("button", { name: /Cảm ơn anh Tanaka/i }).click();

    await page.getByRole("button", { name: /3\. Nghe hiểu/i }).first().click();
    await page.getByRole("button", { name: "450 yên", exact: true }).click();
    await page.getByRole("button", { name: /Bên phải thang máy/i }).click();
    await page.getByRole("button", { name: "Chủ nhật tuần sau", exact: true }).click();
    await page.getByRole("button", { name: /đồng nghiệp cho mượn chiếc ô dự phòng/i }).click();

    await page.getByRole("button", { name: /4\. Viết & Nói AI/i }).first().click();
    await page
      .locator("textarea")
      .fill("先月、京都へ行ってみました。日本語の勉強はとても楽しいです。");
    await page
      .getByPlaceholder(/Gõ tiếng Nhật \/ Romaji thay thế lời nói/i)
      .fill("毎日日本語を勉強しています。N4の文法を頑張ります。");

    await page.getByRole("button", { name: /Hoàn thành & Đồng bộ Lộ trình/i }).click();

    await expect(page.getByTestId("placement-report-view")).toBeVisible({
      timeout: 25_000,
    });
    await expect(
      page.getByText(/Đã tự động đồng bộ toàn bộ website sang cấp độ N4/i),
    ).toBeVisible();

    await page.getByRole("link", { name: /Vào Lộ trình N4 ngay/i }).click();
    await expect(page).toHaveURL(/\/courses\?level=N4/);
    await expect(page.getByText(/Khu thực hành N4:/i)).toBeVisible();
    await expect(page.getByTestId("placement-test-notification")).toHaveCount(0);

    // Đăng nhập lại ở phiên mới bằng tài khoản đã hoàn thành -> vào thẳng Trang chủ (/), không hiện thông báo
    const reloginCtx = await browser.newContext();
    const reloginPage = await reloginCtx.newPage();
    try {
      await reloginPage.goto("/login", { waitUntil: "domcontentloaded" });
      await reloginPage.locator("#login-email").fill(email);
      await reloginPage.locator("#login-password").fill("E2ePlace123!");
      await reloginPage.getByRole("button", { name: /Đăng nhập ngay/i }).click();
      await expect(reloginPage).toHaveURL(/\/$/, { timeout: 20_000 });
      await reloginPage.waitForLoadState("networkidle");
      await expect(reloginPage.getByText(/Lộ trình của bạn/i)).toBeVisible();
      await expect(reloginPage.getByTestId("placement-test-notification")).toHaveCount(0);

      await reloginPage.goto("/courses", { waitUntil: "networkidle" });
      await expect(reloginPage.getByTestId("courses-level-pavilion")).toBeVisible();
      await expect(reloginPage.getByTestId("level-pavilion-N5")).toBeVisible();
      await expect(reloginPage.getByTestId("level-pavilion-N4")).toBeVisible();
      await expect(reloginPage.getByTestId("level-pavilion-N1")).toBeVisible();
    } finally {
      await reloginCtx.close();
    }

    // Tài khoản mới bấm "Tắt & vào Trang chủ" -> đóng modal và chuyển vào màn hình chính (/)
    const dismissCtx = await browser.newContext();
    const dismissPage = await dismissCtx.newPage();
    try {
      await dismissPage.goto("/register", { waitUntil: "domcontentloaded" });
      await dismissPage.getByPlaceholder("Minh Anh").fill("E2E Dismiss User");
      await dismissPage.getByPlaceholder("email@example.com").fill(dismissEmail);
      await dismissPage
        .getByPlaceholder("Ít nhất 8 ký tự (gồm chữ cái và số)")
        .fill("E2eDismiss123!");
      await dismissPage.locator('input[type="checkbox"]').check();
      await dismissPage.getByRole("button", { name: /Đăng ký miễn phí/i }).click();
      await expect(dismissPage).toHaveURL(/\/courses/, { timeout: 20_000 });

      const modal = dismissPage.getByTestId("placement-test-notification");
      await expect(modal).toBeVisible({ timeout: 10_000 });
      await modal.getByRole("button", { name: /Tắt & vào Trang chủ/i }).click();
      await expect(dismissPage).toHaveURL(/\/$/, { timeout: 15_000 });
      await dismissPage.waitForLoadState("networkidle");
      await expect(dismissPage.getByTestId("placement-test-notification")).toHaveCount(0);
    } finally {
      await dismissCtx.close();
    }

    expect(pageErrors).toEqual([]);
    expect(serverErrors).toEqual([]);
  });
});

