const listClass = "list-disc space-y-2 pl-6";

export default function PrivacyPolicyPage() {
  const siteUrl = window.location.origin;

  return (
    <div className="min-h-screen bg-[#0b0b0d] text-white font-['Geist',sans-serif]">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-5">
          <a href="/" className="text-xl font-semibold tracking-tight text-white">CyberDX</a>
          <a href="/" className="text-sm text-white/70 hover:text-white">Trang chủ</a>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-12 sm:py-20">
        <h1 className="text-3xl font-semibold leading-tight sm:text-4xl">CHÍNH SÁCH QUYỀN RIÊNG TƯ</h1>
        <p className="mt-4 text-sm text-white/60">Ngày hiệu lực: 01/12/2026</p>

        <div className="mt-12 space-y-10 text-base leading-7 text-white/75">
          <section aria-labelledby="gioi-thieu">
            <h2 id="gioi-thieu" className="mb-4 text-xl font-semibold text-white">1. Giới thiệu</h2>
            <p>CyberDX được phát triển và vận hành bởi CyberDX, cung cấp giải pháp quản lý hội thoại, chatbot tự động và chăm sóc khách hàng trên các nền tảng mạng xã hội.</p>
          </section>

          <section aria-labelledby="thong-tin-thu-thap">
            <h2 id="thong-tin-thu-thap" className="mb-4 text-xl font-semibold text-white">2. Thông tin thu thập</h2>
            <p className="mb-3">Tùy thuộc vào quyền truy cập được người dùng cấp, chúng tôi có thể thu thập:</p>
            <ul className={listClass}>
              <li>Họ tên, email và thông tin tài khoản.</li>
              <li>ID người dùng, ảnh đại diện.</li>
              <li>Thông tin Facebook Page và Instagram Business.</li>
              <li>Nội dung tin nhắn, bình luận và lịch sử hội thoại.</li>
              <li>Access Token phục vụ kết nối API.</li>
              <li>Thông tin thiết bị và nhật ký hoạt động.</li>
            </ul>
          </section>

          <section aria-labelledby="muc-dich-su-dung">
            <h2 id="muc-dich-su-dung" className="mb-4 text-xl font-semibold text-white">3. Mục đích sử dụng dữ liệu</h2>
            <ul className={listClass}>
              <li>Xác thực và quản lý tài khoản.</li>
              <li>Kết nối các nền tảng mạng xã hội.</li>
              <li>Quản lý và phản hồi tin nhắn khách hàng.</li>
              <li>Cung cấp tính năng chatbot và tự động hóa.</li>
              <li>Hỗ trợ kỹ thuật và đảm bảo an toàn hệ thống.</li>
            </ul>
          </section>

          <section aria-labelledby="chia-se-du-lieu">
            <h2 id="chia-se-du-lieu" className="mb-4 text-xl font-semibold text-white">4. Chia sẻ dữ liệu</h2>
            <p>Chúng tôi không bán dữ liệu cá nhân của người dùng.</p>
            <p className="mt-3">Dữ liệu chỉ được chia sẻ với các nhà cung cấp dịch vụ cần thiết để vận hành hệ thống, trong phạm vi được phép hoặc theo yêu cầu của pháp luật.</p>
            <p className="mt-3">Danh sách nhà cung cấp xử lý dữ liệu: [Danh sách thực tế].</p>
          </section>

          <section aria-labelledby="bao-mat-du-lieu">
            <h2 id="bao-mat-du-lieu" className="mb-4 text-xl font-semibold text-white">5. Bảo mật dữ liệu</h2>
            <p>Chúng tôi áp dụng các biện pháp kỹ thuật và tổ chức phù hợp nhằm bảo vệ dữ liệu khỏi truy cập trái phép, mất mát hoặc sử dụng sai mục đích.</p>
          </section>

          <section aria-labelledby="luu-tru-du-lieu">
            <h2 id="luu-tru-du-lieu" className="mb-4 text-xl font-semibold text-white">6. Lưu trữ dữ liệu</h2>
            <p>Dữ liệu được lưu trữ trong thời gian cần thiết để cung cấp dịch vụ và đáp ứng các nghĩa vụ pháp lý.</p>
            <p className="mt-3">Thời hạn lưu trữ cụ thể: [Thời hạn thực tế].</p>
          </section>

          <section aria-labelledby="quyen-nguoi-dung">
            <h2 id="quyen-nguoi-dung" className="mb-4 text-xl font-semibold text-white">7. Quyền của người dùng</h2>
            <p>Người dùng có quyền yêu cầu truy cập, chỉnh sửa, xóa dữ liệu cá nhân, thu hồi quyền truy cập và ngắt kết nối tài khoản mạng xã hội theo quy định áp dụng.</p>
          </section>

          <section aria-labelledby="xoa-du-lieu">
            <h2 id="xoa-du-lieu" className="mb-4 text-xl font-semibold text-white">8. Xóa dữ liệu</h2>
            <p>Người dùng có thể yêu cầu xóa dữ liệu theo hướng dẫn tại:</p>
            <a className="mt-2 inline-block break-all text-orange-400 underline underline-offset-4 hover:text-orange-300" href="/data-deletion">{siteUrl}/data-deletion</a>
          </section>

          <section aria-labelledby="thay-doi-chinh-sach">
            <h2 id="thay-doi-chinh-sach" className="mb-4 text-xl font-semibold text-white">9. Thay đổi chính sách</h2>
            <p>Chúng tôi có thể cập nhật chính sách này để phù hợp với hoạt động của dịch vụ và quy định pháp luật.</p>
          </section>

          <section aria-labelledby="thong-tin-lien-he">
            <h2 id="thong-tin-lien-he" className="mb-4 text-xl font-semibold text-white">10. Thông tin liên hệ</h2>
            <ul className={listClass}>
              <li>Đơn vị vận hành: CyberDX</li>
              <li>Website: <a className="text-orange-400 underline underline-offset-4 hover:text-orange-300" href={siteUrl}>{siteUrl}</a></li>
              <li>Email: <a className="text-orange-400 underline underline-offset-4 hover:text-orange-300" href="mailto:support@cyberdx.tech">support@cyberdx.tech</a></li>
              <li>Địa chỉ: 357/10/3a Quốc lộ 13, Khu Phố 31, Phường Hiệp Bình, Thành phố Hồ Chí Minh, Việt Nam</li>
            </ul>
          </section>
        </div>
      </main>

      <footer className="border-t border-white/10 px-6 py-6 text-center text-sm text-white/50">
        © {new Date().getFullYear()} CyberDX
      </footer>
    </div>
  );
}
