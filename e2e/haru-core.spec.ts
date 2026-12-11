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
    await expect(page.getByText("7.460 từ vựng + phát âm")).toBeVisible();
    await expect(page.getByText(/876\s*ngữ pháp/).first()).toBeVisible();
    await expect(page.getByText(/2\.161\s*KanjiVG/).first()).toBeVisible();
    await expect(page.getByText("Lộ trình của bạn")).toBeVisible();

    expect(pageErrors, `Unexpected page errors: ${pageErrors.join("; ")}`).toEqual([]);
    expect(
      serverErrors,
      `Unexpected 5xx responses: ${JSON.stringify(serverErrors)}`,
    ).toEqual([]);
  });

  test("2. Đăng nhập sai báo lỗi & Đăng ký/Đăng nhập STUDENT chuyển vào /dashboard", async ({
    page,
  }) => {
    const { pageErrors, serverErrors } = trackHealthErrors(page);
    const ts = Date.now();
    const email = `e2e-test-student-${ts}@test.local`;
    const password = "E2eStudent123!";

    // 2a. Sai mật khẩu trên /login phải hiển thị thông báo lỗi và giữ nguyên trang /login
    await page.goto("/login", { waitUntil: "domcontentloaded" });
    await page.locator("#login-email").fill("e2e-test-nonexistent@test.local");
    await page.locator("#login-password").fill("WrongPassword999!");
    await page.getByRole("button", { name: /Đăng nhập ngay/i }).click();

    await expect(page.getByText(/Email hoặc mật khẩu không đúng/i)).toBeVisible();
    await expect(page).toHaveURL(/\/login/);

    // 2b. Đăng ký tài khoản STUDENT tạm (prefix e2e-test-) và tự chuyển vào /dashboard
    await page.goto("/register", { waitUntil: "domcontentloaded" });
    await page.getByPlaceholder("Minh Anh").fill("E2E Hoc Vien");
    await page.getByPlaceholder("email@example.com").fill(email);
    await page
      .getByPlaceholder("Ít nhất 8 ký tự (gồm chữ cái và số)")
      .fill(password);
    await page.locator('input[type="checkbox"]').check();
    await page.getByRole("button", { name: /Đăng ký miễn phí/i }).click();

    await expect(page).toHaveURL(/\/dashboard/, { timeout: 20_000 });
    await expect(page.getByText(/E2E Hoc Vien|Kế hoạch hôm nay/i).first()).toBeVisible();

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

    await page.goto("/register", { waitUntil: "domcontentloaded" });
    await page.getByPlaceholder("Minh Anh").fill("E2E Student RBAC");
    await page.getByPlaceholder("email@example.com").fill(email);
    await page
      .getByPlaceholder("Ít nhất 8 ký tự (gồm chữ cái và số)")
      .fill(password);
    await page.locator('input[type="checkbox"]').check();
    await page.getByRole("button", { name: /Đăng ký miễn phí/i }).click();
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 20_000 });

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

  test("4. Kho học liệu mở rộng (/vocabulary, /grammar, /kanji) tải mượt và lọc cấp độ JLPT ổn định", async ({
    page,
  }) => {
    const { pageErrors, serverErrors } = trackHealthErrors(page);

    // 4a. /vocabulary + Kho mở rộng JLPT + lọc N4
    await page.goto("/vocabulary", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Kho mở rộng JLPT" }).click();
    await expect(page.getByText(/Kho mở rộng JLPT/i).first()).toBeVisible();
    await page.getByRole("button", { name: "N4", exact: true }).click();
    await expect(page.getByText(/Đang hiển thị/i)).toBeVisible();

    // 4b. /grammar + Kho mở rộng JLPT + lọc N4 + nhãn phân tầng Dễ -> Khó
    await page.goto("/grammar", { waitUntil: "networkidle" });
    await expect(page.getByText(/Mẫu 01/).first()).toBeVisible();
    await expect(page.getByText("Cơ bản").first()).toBeVisible();
    await page.getByRole("button", { name: "Kho mở rộng JLPT" }).click();
    await page.getByRole("button", { name: "N4", exact: true }).click();
    await expect(page.getByText(/mẫu ngữ pháp|Đang hiển thị/i).first()).toBeVisible();

    // 4c. /kanji + chuyển tab Kho tra cứu + lọc N3
    await page.goto("/kanji", { waitUntil: "networkidle" });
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
    await expect(page.getByRole("button", { name: /〇一\s*Từ vựng/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /〇二\s*Ngữ pháp/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /〇三\s*Bài tập/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /〇四\s*Chữ Hán/i })).toBeVisible();

    await page.getByRole("button", { name: /〇二\s*Ngữ pháp/i }).click();
    await expect(page.getByText(/です/).first()).toBeVisible();
    await expect(page.getByText("Cơ bản").first()).toBeVisible();
    await expect(page.getByText("Ứng dụng").first()).toBeVisible();
    await expect(page.getByText("Nâng cao").first()).toBeVisible();

    expect(pageErrors).toEqual([]);
    expect(serverErrors).toEqual([]);
  });
});

test.describe("Mobile Viewport Layout Check (390x844)", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("6. Trang chủ, Từ vựng, Ngữ pháp và Bài học không tràn khung ngang trên màn hình điện thoại", async ({
    page,
  }) => {
    const { pageErrors, serverErrors } = trackHealthErrors(page);

    for (const route of ["/", "/vocabulary", "/grammar", "/lessons/n5-bai-01"]) {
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
      "/vocabulary",
      "/grammar",
      "/kanji",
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

