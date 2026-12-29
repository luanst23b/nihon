import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Logger,
  Optional,
  Post,
  Query,
  Req,
  Res,
} from '@nestjs/common';
import { createHmac } from 'node:crypto';
import * as bcrypt from 'bcryptjs';
import type { Request, Response } from 'express';
import { CacheService } from '../../common/cache/cache.service';
import {
  resolveJwtSecret,
  sanitizePlainText,
  timingSafeCompare,
} from '../../common/security/security.util';
import { TokenRevocationService } from '../../common/security/token-revocation.service';
import { PrismaService } from '../../prisma/prisma.service';
import { SocialAuthVerifierService } from '../auth/social-auth-verifier.service';

const LEGAL_BASE_STYLES = `
  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: #FAF8F4;
    color: #1C1917;
    margin: 0;
    padding: 24px 16px;
    line-height: 1.65;
  }
  .wrap {
    max-width: 760px;
    margin: 0 auto;
    background: #FFFFFF;
    border: 1px solid #ECE7DE;
    border-radius: 18px;
    padding: 28px 24px;
    box-shadow: 0 8px 28px rgba(28, 25, 23, 0.05);
  }
  .badge {
    display: inline-block;
    background: #E8F2EE;
    color: #1F5E4B;
    font-weight: 700;
    font-size: 12px;
    padding: 4px 11px;
    border-radius: 999px;
    margin-bottom: 10px;
  }
  h1 { color: #1F5E4B; font-size: 24px; margin: 4px 0 12px; }
  h2 { color: #1C1917; font-size: 17px; margin-top: 22px; margin-bottom: 8px; }
  p, li { color: #4B4640; font-size: 14px; }
  ul { padding-left: 20px; }
  .box {
    background: #F7F4EE;
    border-left: 4px solid #1F5E4B;
    padding: 12px 14px;
    border-radius: 8px;
    margin: 14px 0;
  }
  .warn {
    background: #FDECEB;
    border-left: 4px solid #C83E37;
    padding: 12px 14px;
    border-radius: 8px;
    margin: 14px 0;
  }
  label { display: block; font-weight: 600; font-size: 13px; margin: 12px 0 6px; }
  input {
    width: 100%;
    box-sizing: border-box;
    padding: 11px 12px;
    border: 1px solid #D9D2C5;
    border-radius: 10px;
    font-size: 14px;
    background: #FAF8F4;
  }
  button {
    margin-top: 16px;
    width: 100%;
    background: #C83E37;
    color: #FFFFFF;
    border: none;
    border-radius: 999px;
    padding: 13px;
    font-weight: 700;
    font-size: 14px;
    cursor: pointer;
  }
  .google-btn {
    display: block;
    box-sizing: border-box;
    text-align: center;
    text-decoration: none;
    margin-top: 12px;
    width: 100%;
    background: #FFFFFF;
    color: #1C1917;
    border: 1px solid #D9D2C5;
    border-radius: 999px;
    padding: 12px 16px;
    font-weight: 700;
    font-size: 14px;
  }
  .divider {
    text-align: center;
    margin: 20px 0 12px;
    font-size: 12px;
    color: #6B655E;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  nav { margin-top: 22px; font-size: 13px; }
  nav a { color: #1F5E4B; font-weight: 600; margin-right: 16px; text-decoration: none; }
`;

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

@Controller('legal')
export class LegalController {
  private readonly logger = new Logger(LegalController.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly cache: CacheService,
    @Optional() private readonly tokenRevocation?: TokenRevocationService,
    @Optional() private readonly socialVerifier?: SocialAuthVerifierService,
  ) {}

  @Get('policies')
  getLegalSummary() {
    return {
      appName: 'Haru Japanese',
      effectiveLaw: 'Luật Bảo vệ dữ liệu cá nhân 2025 (Luật số 91/2025/QH15)',
      breachNotificationSlaHours: 72,
      trackingEnabled: false,
      privacyPolicyPath: '/api/legal/privacy-policy',
      termsPath: '/api/legal/terms',
      accountDeletionPath: '/api/legal/account-deletion',
      supportEmail: 'support@harujapanese.app',
      dataCollected: [
        'Email đăng nhập và tên hiển thị (xác thực & đồng bộ học tập)',
        'Mục tiêu JLPT, tiến độ bài học, thẻ SRS & điểm kiểm tra',
        'Âm thanh thu từ micro (chỉ truyền trực tiếp khi người dùng chủ động nhấn Nói với AI để phân tích phát âm; không lưu bản ghi âm lâu dài)',
        'Ảnh đại diện do người dùng tự nguyện chọn hoặc tải lên từ thư viện ảnh',
      ],
      permissions: [
        {
          permission: 'Micro (RECORD_AUDIO / NSMicrophoneUsageDescription)',
          purposeVi:
            'Thu giọng nói tiếng Nhật khi người dùng chủ động luyện nói & sửa phát âm với Gia sư AI.',
        },
        {
          permission: 'Thư viện ảnh (NSPhotoLibraryUsageDescription)',
          purposeVi:
            'Cho phép người dùng tự chọn ảnh cá nhân làm ảnh đại diện trong Hồ sơ.',
        },
      ],
    };
  }

  @Get('privacy-policy')
  privacyPolicyHtml(@Res() res: Response) {
    const html = `<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Chính sách Quyền riêng tư — Haru Japanese</title>
  <style>${LEGAL_BASE_STYLES}</style>
</head>
<body>
  <main class="wrap">
    <span class="badge">Luật Bảo vệ Dữ liệu Cá nhân 91/2025/QH15 · Cập nhật 2026</span>
    <h1>Chính sách Quyền riêng tư &amp; Bảo vệ Dữ liệu Cá nhân</h1>
    <p>Ứng dụng <strong>Haru Japanese</strong> cam kết thu thập, xử lý và bảo vệ dữ liệu cá nhân minh bạch theo quy định pháp luật Việt Nam (Luật số 91/2025/QH15 có hiệu lực từ 01/01/2026) và chính sách an toàn của Apple App Store / Google Play.</p>

    <h2>1. Dữ liệu chúng tôi thu thập</h2>
    <ul>
      <li><strong>Thông tin tài khoản:</strong> Email, mật khẩu được băm một chiều (bcrypt), tên hiển thị, ảnh đại diện (tùy chọn).</li>
      <li><strong>Dữ liệu học tập:</strong> Mục tiêu JLPT (N5–N1), tiến độ 80 bài học, lịch ôn tập SRS, điểm kiểm tra và ghi chú mục tiêu cho Gia sư AI (nếu người dùng tự nhập).</li>
      <li><strong>Quyền Micro:</strong> Chỉ truy cập khi bạn nhấn nút thu âm trong Gia sư AI để chấm phát âm tiếng Nhật; không thu âm nền và không bán dữ liệu giọng nói.</li>
      <li><strong>Quyền Thư viện ảnh:</strong> Chỉ truy cập một ảnh bạn chọn khi đổi ảnh đại diện trong mục Hồ sơ.</li>
      <li><strong>Quảng cáo &amp; Theo dõi (ATT):</strong> Haru Japanese <strong>KHÔNG</strong> sử dụng SDK quảng cáo bên thứ ba (như AdMob) và <strong>KHÔNG</strong> theo dõi người dùng qua App Tracking Transparency.</li>
    </ul>

    <h2>2. Cơ chế Đồng ý Tự nguyện &amp; Quyền Rút lại Đồng ý</h2>
    <p>Khi đăng ký tài khoản, ô đồng ý chính sách được để trống mặc định để bạn tự nguyện đánh dấu xác nhận. Trong quá trình sử dụng, bạn có quyền <strong>rút lại sự đồng ý cá nhân hóa AI</strong> hoặc <strong>xóa vĩnh viễn tài khoản</strong> bất kỳ lúc nào ngay trong ứng dụng (mục <em>Hồ sơ &gt; Chính sách &amp; Bảo mật</em>) hoặc qua cổng web xóa tài khoản bên ngoài.</p>

    <h2>3. Lưu trữ, Bảo mật &amp; Quy trình Thông báo Sự cố 72 giờ</h2>
    <div class="box">
      <p style="margin:0;">Dữ liệu được truyền qua giao thức mã hóa HTTPS/TLS. Nếu phát sinh sự cố lộ lọt hoặc xâm phạm dữ liệu cá nhân, Haru Japanese cam kết đánh giá mức độ, khắc phục khẩn cấp và thông báo tới cơ quan chức năng có thẩm quyền cũng như người dùng bị ảnh hưởng trong vòng <strong>tối đa 72 giờ</strong> theo quy định pháp luật.</p>
    </div>

    <h2>4. Liên hệ &amp; Yêu cầu Dữ liệu</h2>
    <p>Mọi thắc mắc về dữ liệu cá nhân xin liên hệ: <strong>support@harujapanese.app</strong>.</p>
    <nav>
      <a href="/api/legal/account-deletion">Xóa tài khoản &amp; Dữ liệu</a>
      <a href="/api/legal/terms">Điều khoản Sử dụng &amp; IAP</a>
    </nav>
  </main>
</body>
</html>`;
    res.type('text/html; charset=utf-8').send(html);
  }

  @Get('terms')
  termsHtml(@Res() res: Response) {
    const html = `<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Điều khoản Sử dụng &amp; IAP — Haru Japanese</title>
  <style>${LEGAL_BASE_STYLES}</style>
</head>
<body>
  <main class="wrap">
    <span class="badge">Haru Japanese · Giáo dục Ngôn ngữ</span>
    <h1>Điều khoản Sử dụng &amp; Đăng ký Haru Pro</h1>
    <h2>1. Mô hình ứng dụng Giáo dục độc lập</h2>
    <p>Haru Japanese cung cấp lộ trình tự học tiếng Nhật từ sơ cấp đến cao cấp (N5–N1), luyện viết Kanji, đọc hiểu, flashcard SRS và luyện hội thoại AI.</p>
    <h2>2. Thanh toán nội dung số (In-App Purchase)</h2>
    <ul>
      <li>Mọi gói nâng cấp Haru Pro (theo Tháng / theo Năm) trên ứng dụng di động được xử lý hoàn toàn qua hệ thống thanh toán chính thức của <strong>Apple App Store (StoreKit)</strong> hoặc <strong>Google Play Billing</strong>.</li>
      <li>Đăng ký tự động gia hạn trừ khi bạn tắt gia hạn ít nhất 24 giờ trước khi kết thúc chu kỳ hiện tại trong phần Cài đặt tài khoản Apple ID / Google Play.</li>
      <li>Không hỗ trợ giao dịch chuyển khoản ngoài hay trao đổi tài sản ảo trái phép giữa người dùng.</li>
    </ul>
    <h2>3. An toàn Cộng đồng &amp; Nội dung AI</h2>
    <p>Người dùng có thể báo cáo nội dung AI hoặc chặn/báo cáo tên hiển thị vi phạm trên Bảng xếp hạng bất cứ lúc nào ngay trong ứng dụng.</p>
    <nav>
      <a href="/api/legal/privacy-policy">Chính sách Quyền riêng tư</a>
      <a href="/api/legal/account-deletion">Cổng Xóa tài khoản</a>
    </nav>
  </main>
</body>
</html>`;
    res.type('text/html; charset=utf-8').send(html);
  }

  @Get('account-deletion')
  accountDeletionFormHtml(@Res() res: Response) {
    res
      .type('text/html; charset=utf-8')
      .send(this.renderDeletionPage({ status: 'idle' }));
  }

  @Post('account-deletion')
  @HttpCode(HttpStatus.OK)
  async submitAccountDeletion(
    @Body() body: { email?: string; password?: string },
    @Res() res: Response,
  ) {
    const email = sanitizePlainText(String(body?.email ?? ''))
      .trim()
      .toLowerCase();
    const password = String(body?.password ?? '');

    if (!email || !email.includes('@') || !password) {
      res
        .status(HttpStatus.BAD_REQUEST)
        .type('text/html; charset=utf-8')
        .send(
          this.renderDeletionPage({
            status: 'error',
            email,
            message:
              'Vui lòng nhập đầy đủ Email và Mật khẩu tài khoản cần xóa.',
          }),
        );
      return;
    }

    const user = await this.prisma.user.findUnique({
      where: { email },
      select: { id: true, email: true, passwordHash: true },
    });

    const valid =
      user && user.passwordHash
        ? await bcrypt.compare(password, user.passwordHash)
        : false;

    if (!user || !valid) {
      res
        .status(HttpStatus.UNAUTHORIZED)
        .type('text/html; charset=utf-8')
        .send(
          this.renderDeletionPage({
            status: 'error',
            email,
            message:
              'Thông tin Email hoặc Mật khẩu không chính xác. Không thể thực hiện xóa tài khoản.',
          }),
        );
      return;
    }

    await this.permanentlyDeleteUser(user.id, email);

    this.logger.warn(`Account deleted permanently via web portal: ${email}`);

    res
      .status(HttpStatus.OK)
      .type('text/html; charset=utf-8')
      .send(
        this.renderDeletionPage({
          status: 'deleted',
          email,
          message: `Tài khoản ${email} cùng toàn bộ tiến độ bài học, thẻ SRS, điểm kiểm tra và hồ sơ cá nhân đã được xóa vĩnh viễn khỏi hệ thống Haru Japanese.`,
        }),
      );
  }

  @Get('account-deletion/google')
  async startGoogleDeletion(@Req() req: Request, @Res() res: Response) {
    if (
      !this.socialVerifier ||
      !this.socialVerifier.getPublicSocialConfig().googleRelayEnabled
    ) {
      res
        .status(HttpStatus.SERVICE_UNAVAILABLE)
        .type('text/html; charset=utf-8')
        .send(
          this.renderDeletionPage({
            status: 'error',
            message:
              'Xác thực xóa qua Google hiện chưa bật trên máy chủ này. Vui lòng xóa trực tiếp trong ứng dụng Haru (Hồ sơ > Chính sách & Bảo mật) hoặc liên hệ support@harujapanese.app.',
          }),
        );
      return;
    }

    const origin = this.resolvePublicOrigin(req);
    const url = await this.socialVerifier.createGoogleRelayAuthorizationUrl({
      appRedirect: `${origin}/api/legal/account-deletion/google/return`,
      callbackUri: `${origin}/api/auth/social/google/callback`,
      acceptedPrivacy: true,
    });
    res.redirect(302, url);
  }

  @Get('account-deletion/google/return')
  async returnGoogleDeletion(
    @Query('socialTicket') socialTicket: string | undefined,
    @Query('socialError') socialError: string | undefined,
    @Res() res: Response,
  ) {
    if (socialError || !socialTicket || !this.socialVerifier) {
      res
        .status(HttpStatus.BAD_REQUEST)
        .type('text/html; charset=utf-8')
        .send(
          this.renderDeletionPage({
            status: 'error',
            message:
              'Xác thực Google không thành công hoặc đã bị hủy. Vui lòng thử lại.',
          }),
        );
      return;
    }

    try {
      const { identity } =
        await this.socialVerifier.consumeExchangeTicket(socialTicket);
      const user = await this.prisma.user.findFirst({
        where: {
          OR: [{ googleSub: identity.sub }, { email: identity.email }],
        },
        select: { id: true, email: true },
      });
      if (!user) {
        res
          .status(HttpStatus.NOT_FOUND)
          .type('text/html; charset=utf-8')
          .send(
            this.renderDeletionPage({
              status: 'error',
              email: identity.email,
              message: `Không tìm thấy tài khoản Haru Japanese liên kết với ${identity.email}.`,
            }),
          );
        return;
      }

      const confirmToken = this.signDeleteToken(user.id, user.email);

      res
        .status(HttpStatus.OK)
        .type('text/html; charset=utf-8')
        .send(
          this.renderDeletionPage({
            status: 'confirm_social',
            email: user.email,
            confirmToken,
          }),
        );
    } catch {
      res
        .status(HttpStatus.UNAUTHORIZED)
        .type('text/html; charset=utf-8')
        .send(
          this.renderDeletionPage({
            status: 'error',
            message:
              'Phiên xác thực Google đã hết hạn. Vui lòng bấm xác thực lại.',
          }),
        );
    }
  }

  @Post('account-deletion/confirm-social')
  @HttpCode(HttpStatus.OK)
  async confirmGoogleDeletion(
    @Body() body: { token?: string },
    @Res() res: Response,
  ) {
    const token = String(body?.token ?? '').trim();
    if (!token) {
      res
        .status(HttpStatus.BAD_REQUEST)
        .type('text/html; charset=utf-8')
        .send(
          this.renderDeletionPage({
            status: 'error',
            message: 'Thiếu mã xác thực xóa tài khoản.',
          }),
        );
      return;
    }

    try {
      const payload = this.verifyDeleteToken(token);
      if (!payload) {
        throw new Error('INVALID_TOKEN');
      }

      const user = await this.prisma.user.findUnique({
        where: { id: payload.sub },
        select: { id: true, email: true },
      });
      if (!user) {
        res
          .status(HttpStatus.NOT_FOUND)
          .type('text/html; charset=utf-8')
          .send(
            this.renderDeletionPage({
              status: 'error',
              message: 'Tài khoản này đã được xóa trước đó hoặc không tồn tại.',
            }),
          );
        return;
      }

      await this.permanentlyDeleteUser(user.id, user.email);
      this.logger.warn(
        `Google account deleted permanently via web portal: ${user.email}`,
      );

      res
        .status(HttpStatus.OK)
        .type('text/html; charset=utf-8')
        .send(
          this.renderDeletionPage({
            status: 'deleted',
            email: user.email,
            message: `Tài khoản ${user.email} cùng toàn bộ tiến độ bài học, thẻ SRS, điểm kiểm tra và hồ sơ cá nhân đã được xóa vĩnh viễn khỏi hệ thống Haru Japanese.`,
          }),
        );
    } catch {
      res
        .status(HttpStatus.UNAUTHORIZED)
        .type('text/html; charset=utf-8')
        .send(
          this.renderDeletionPage({
            status: 'error',
            message:
              'Liên kết xác nhận xóa tài khoản đã hết hạn hoặc không hợp lệ. Vui lòng xác thực Google lại.',
          }),
        );
    }
  }

  private async permanentlyDeleteUser(userId: string, email: string) {
    await this.prisma.user.delete({ where: { id: userId } });
    await this.tokenRevocation?.revokeAllForUser(userId);
    await this.cache.invalidatePrefixesAsync(
      `auth:user:${userId}`,
      `progress:summary:${userId}`,
      `progress:leaderboard:`,
      `ai:userctx:${userId}`,
    );
    this.logger.log(`Purged user caches after deletion: ${email}`);
  }

  private signDeleteToken(userId: string, email: string): string {
    const payload = Buffer.from(
      JSON.stringify({
        typ: 'web_account_delete',
        sub: userId,
        email,
        exp: Math.floor(Date.now() / 1000) + 300,
      }),
      'utf8',
    ).toString('base64url');
    const sig = createHmac('sha256', resolveJwtSecret(process.env.JWT_SECRET))
      .update(payload)
      .digest('base64url');
    return `${payload}.${sig}`;
  }

  private verifyDeleteToken(
    token: string,
  ): { sub: string; email: string } | null {
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [payloadB64, sigB64] = parts;
    const expectedSig = createHmac(
      'sha256',
      resolveJwtSecret(process.env.JWT_SECRET),
    )
      .update(payloadB64)
      .digest('base64url');
    if (!timingSafeCompare(sigB64, expectedSig)) return null;
    try {
      const parsed = JSON.parse(
        Buffer.from(payloadB64, 'base64url').toString('utf8'),
      ) as { typ?: string; sub?: string; email?: string; exp?: number };
      if (
        parsed.typ !== 'web_account_delete' ||
        !parsed.sub ||
        !parsed.exp ||
        parsed.exp <= Math.floor(Date.now() / 1000)
      ) {
        return null;
      }
      return { sub: parsed.sub, email: parsed.email || '' };
    } catch {
      return null;
    }
  }

  private resolvePublicOrigin(req: Request): string {
    const explicit = process.env.BACKEND_PUBLIC_URL?.trim().replace(/\/+$/, '');
    if (explicit) return explicit;
    const host = req.get('host') || 'localhost:3001';
    const proto = req.protocol === 'https' ? 'https' : 'http';
    return `${proto}://${host}`;
  }

  private renderDeletionPage(opts: {
    status: 'idle' | 'error' | 'deleted' | 'confirm_social';
    email?: string;
    message?: string;
    confirmToken?: string;
  }) {
    const safeEmail = escapeHtml(opts.email ?? '');
    const safeMsg = escapeHtml(opts.message ?? '');
    const safeConfirmToken = escapeHtml(opts.confirmToken ?? '');
    return `<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Xóa Tài Khoản Vĩnh Viễn — Haru Japanese</title>
  <style>${LEGAL_BASE_STYLES}</style>
</head>
<body>
  <main class="wrap">
    <span class="badge">Cổng Xóa Tài Khoản Công Khai · Google Play &amp; App Store</span>
    <h1>Yêu cầu Xóa Tài Khoản Haru Japanese</h1>
    <p>Người dùng có thể xóa tài khoản trực tiếp bên trong ứng dụng (<em>Hồ sơ &gt; Xóa tài khoản vĩnh viễn</em>) hoặc xác nhận ngay tại biểu mẫu web này.</p>
    <div class="box">
      <p style="margin:0 0 8px;"><strong>Dữ liệu bị xóa vĩnh viễn ngay lập tức:</strong> Hồ sơ tài khoản (email, tên, ảnh đại diện), toàn bộ tiến độ 80 bài học, thẻ ôn tập SRS, kết quả bài thi JLPT, ghi chú Gia sư AI và lịch sử giao dịch liên quan.</p>
      <p style="margin:0;color:#C83E37;"><strong>Lưu ý về gói Pro tự gia hạn:</strong> Việc xóa tài khoản Haru không tự động hủy gói đăng ký định kỳ trên Apple App Store hoặc Google Play. Nếu đang bật gia hạn, hãy tắt gia hạn trong phần Đăng ký (Subscriptions) của cửa hàng trước hoặc ngay sau khi xóa tài khoản.</p>
    </div>
    ${
      opts.status === 'deleted'
        ? `<div class="box" style="border-left-color:#1F5E4B;"><p style="margin:0;color:#1F5E4B;"><strong>Hoàn tất xóa tài khoản:</strong> ${safeMsg}</p></div>`
        : opts.status === 'error'
          ? `<div class="warn"><p style="margin:0;color:#C83E37;"><strong>Lỗi xác thực:</strong> ${safeMsg}</p></div>`
          : ''
    }
    ${
      opts.status === 'confirm_social'
        ? `<div class="warn"><p style="margin:0;">Đã xác thực Google thành công cho tài khoản <strong>${safeEmail}</strong>. Nhấn nút bên dưới nếu bạn chắc chắn muốn xóa vĩnh viễn toàn bộ dữ liệu.</p></div>
          <form method="post" action="/api/legal/account-deletion/confirm-social">
            <input type="hidden" name="token" value="${safeConfirmToken}" />
            <button type="submit">Xác nhận Xóa Vĩnh Viễn Tài Khoản ${safeEmail}</button>
          </form>`
        : opts.status !== 'deleted'
          ? `<form method="post" action="/api/legal/account-deletion">
              <label for="email">Email tài khoản Haru</label>
              <input id="email" name="email" type="email" required value="${safeEmail}" placeholder="example@email.com" />
              <label for="password">Mật khẩu hiện tại để xác thực quyền sở hữu</label>
              <input id="password" name="password" type="password" required placeholder="Nhập mật khẩu" />
              <button type="submit">Xác nhận Xóa Vĩnh Viễn Tài Khoản</button>
            </form>
            <div class="divider">Hoặc tài khoản đăng nhập bằng Google</div>
            <a class="google-btn" href="/api/legal/account-deletion/google">Xác thực qua Google để Xóa Tài Khoản</a>`
          : ''
    }
    <nav>
      <a href="/api/legal/privacy-policy">Chính sách Quyền riêng tư</a>
      <a href="/api/legal/terms">Điều khoản Sử dụng</a>
    </nav>
  </main>
</body>
</html>`;
  }
}
