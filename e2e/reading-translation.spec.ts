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

test.describe("Reading Comprehension & Translation Hub E2E", () => {
  test("1. /reading hiển thị đủ 2 tab, bộ lọc JLPT và chuyển qua lại ổn định", async ({
    page,
  }) => {
    const { pageErrors, serverErrors } = trackHealthErrors(page);

    const res = await page.goto("/reading", { waitUntil: "networkidle" });
    expect(res?.status()).toBe(200);

    await expect(
      page.getByRole("heading", {
        name: /Đọc hiểu Trường văn & Luyện dịch Việt → Nhật/,
      }),
    ).toBeVisible();

    await expect(
      page.getByRole("tab", { name: /Đọc hiểu Trường văn/ }),
    ).toHaveAttribute("aria-selected", "true");
    await expect(page.getByText("Ngày đầu tiên của tôi tại Tokyo")).toBeVisible();

    await page
      .getByRole("tab", { name: /Luyện dịch Việt → Nhật/ })
      .click();
    await expect(page).toHaveURL(/tab=translate/);
    await expect(
      page.getByText(/Bài 01: Tự giới thiệu bản thân/),
    ).toBeVisible();

    await page.getByRole("button", { name: /^N3\b/ }).click();
    await expect(page.getByText(/N3 · Bộ 01/).first()).toBeVisible();

    expect(pageErrors).toEqual([]);
    expect(serverErrors).toEqual([]);
  });

  test("2. /reading/[slug]: Bật/tắt Furigana, Dịch từng đoạn, Nộp bài và Tô sáng dẫn chứng", async ({
    page,
  }) => {
    const { pageErrors, serverErrors } = trackHealthErrors(page);

    await page.goto("/reading/doc-hieu-n5-01-nhat-ky-ngay-dau-den-tokyo", {
      waitUntil: "networkidle",
    });

    await expect(page.getByText("Ngày đầu tiên của tôi tại Tokyo")).toBeVisible();

    // N5 mặc định bật Furigana (<rt> xuất hiện)
    const furiganaBtn = page.getByRole("button", {
      name: /Đang bật Furigana|Bật Furigana/,
    });
    await expect(furiganaBtn).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("ruby rt").first()).toBeVisible();

    // Tắt Furigana -> <rt> biến mất
    await furiganaBtn.click();
    await expect(furiganaBtn).toHaveAttribute("aria-pressed", "false");
    await expect(page.locator("ruby rt")).toHaveCount(0);

    // Bật lại Furigana
    await furiganaBtn.click();
    await expect(page.locator("ruby rt").first()).toBeVisible();

    // Bật Dịch đối chiếu từng đoạn (mặc định ẩn trước khi bấm)
    await expect(page.getByText("Dịch đoạn 1:")).toHaveCount(0);
    await page.getByRole("button", { name: /Dịch từng đoạn/ }).click();
    await expect(page.getByText("Dịch đoạn 1:")).toBeVisible();

    // Chọn đáp án câu 1 và nộp bài
    await page.getByRole("button", { name: /^1\b/ }).first().click();
    await page.getByRole("button", { name: /Nộp bài & Chấm điểm/ }).click();

    await expect(page.getByText(/Đúng \d+\/\d+ câu/)).toBeVisible();
    await expect(page.getByText("Giải thích:").first()).toBeVisible();

    // Bấm xem dẫn chứng -> thẻ <mark> tô sáng câu trích trong bài đọc
    await page
      .getByRole("button", { name: /Xem dẫn chứng trong bài/ })
      .first()
      .click();
    await expect(page.locator("mark").first()).toBeVisible();

    expect(pageErrors).toEqual([]);
    expect(serverErrors).toEqual([]);
  });

  test("3. /reading/translate/[slug]: Dịch thử câu 1, xem bảng phân tích và chuyển câu 2", async ({
    page,
  }) => {
    const { pageErrors, serverErrors } = trackHealthErrors(page);

    await page.goto(
      "/reading/translate/luyen-dich-n5-01-tu-gioi-thieu-va-nghe-nghiep",
      { waitUntil: "networkidle" },
    );

    await expect(
      page.getByRole("heading", { name: "Ngữ pháp trọng tâm" }),
    ).toBeVisible();
    await expect(page.getByText("Câu 1 / 7")).toBeVisible();

    // Gõ bản dịch tiếng Nhật đúng và bấm Kiểm tra ngay (Lớp 1 miễn phí)
    await page.locator("#translation-input").fill("わたしはベトナム人です。");
    await page.getByRole("button", { name: "Kiểm tra ngay" }).click();

    await expect(page.getByText("100%", { exact: true })).toBeVisible();
    await expect(page.getByText("Đáp án mẫu chuẩn tự nhiên (bấm loa để nghe giọng Tokyo)")).toBeVisible();
    await expect(page.getByText("Giải phẫu cấu trúc từng cụm từ trong câu")).toBeVisible();

    // Sang câu tiếp theo -> chuyển Câu 2 / 7
    await page.getByRole("button", { name: /Sang câu tiếp theo/ }).click();
    await expect(page.getByText("Câu 2 / 7")).toBeVisible();

    expect(pageErrors).toEqual([]);
    expect(serverErrors).toEqual([]);
  });

  test("4. Kiểm tra giao diện Mobile (390x844) không tràn khung ngang trên /reading", async ({
    page,
  }) => {
    const { pageErrors, serverErrors } = trackHealthErrors(page);
    await page.setViewportSize({ width: 390, height: 844 });

    for (const route of [
      "/reading",
      "/reading/doc-hieu-n5-01-nhat-ky-ngay-dau-den-tokyo",
      "/reading/translate/luyen-dich-n5-01-tu-gioi-thieu-va-nghe-nghiep",
    ]) {
      const res = await page.goto(route, { waitUntil: "networkidle" });
      expect(res?.status()).toBe(200);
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

    expect(pageErrors).toEqual([]);
    expect(serverErrors).toEqual([]);
  });

  test("5. Mở khóa nửa đầu N5 (Bài 01–05 Miễn phí) và khóa Pro từ Bài 06 trở đi", async ({
    page,
  }) => {
    const { pageErrors, serverErrors } = trackHealthErrors(page);

    // Bài 05 N5 mở miễn phí đầy đủ
    await page.goto("/reading/doc-hieu-n5-05-quan-ca-phe-gan-nha-ga", {
      waitUntil: "networkidle",
    });
    await expect(page.getByText("MIỄN PHÍ").first()).toBeVisible();
    await expect(page.getByText("Đoạn 02")).toBeVisible();

    // Bài 06 N5 Đọc hiểu khóa Pro (chỉ xem trước Đoạn 01)
    await page.goto("/reading/doc-hieu-n5-06-mua-qua-o-asakusa", {
      waitUntil: "networkidle",
    });
    await expect(page.getByText("KHÓA PRO · XEM TRƯỚC")).toBeVisible();
    await expect(page.getByText("Đoạn 01")).toBeVisible();
    await expect(page.getByText("Đoạn 02")).toHaveCount(0);
    await expect(
      page.getByText("Mở khóa toàn bài đọc & câu hỏi đối chiếu dẫn chứng"),
    ).toBeVisible();

    // Bộ 06 N5 Luyện dịch khóa Pro
    await page.goto("/reading/translate/luyen-dich-n5-06-tinh-tu-i-va-na", {
      waitUntil: "networkidle",
    });
    await expect(page.getByText("KHÓA PRO · XEM TRƯỚC")).toBeVisible();
    await expect(
      page.getByText("Mở khóa trọn bộ 50 bộ (350 câu) Luyện dịch Việt → Nhật"),
    ).toBeVisible();

    expect(pageErrors).toEqual([]);
    expect(serverErrors).toEqual([]);
  });
});

