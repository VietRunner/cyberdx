const listClass = "list-disc space-y-2 pl-6";

export default function TermsOfServicePage() {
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
        <h1 className="text-3xl font-semibold leading-tight sm:text-4xl">ĐIỀU KHOẢN DỊCH VỤ</h1>
        <p className="mt-4 text-sm text-white/60">Ngày hiệu lực: 01/12/2026</p>

        <div className="mt-12 space-y-10 text-base leading-7 text-white/75">
          <section aria-labelledby="chap-nhan-dieu-khoan">
            <h2 id="chap-nhan-dieu-khoan" className="mb-4 text-xl font-semibold text-white">1. Chấp nhận điều khoản</h2>
            <p>Khi đăng ký hoặc sử dụng CyberDX, người dùng đồng ý với các điều khoản dịch vụ và chính sách quyền riêng tư được công bố.</p>
          </section>

          <section aria-labelledby="pham-vi-dich-vu">
            <h2 id="pham-vi-dich-vu" className="mb-4 text-xl font-semibold text-white">2. Phạm vi dịch vụ</h2>
            <p>Ứng dụng cung cấp các tính năng quản lý hội thoại, chatbot, tự động hóa phản hồi và tích hợp với các nền tảng mạng xã hội được hỗ trợ.</p>
          </section>

          <section aria-labelledby="trach-nhiem-nguoi-dung">
            <h2 id="trach-nhiem-nguoi-dung" className="mb-4 text-xl font-semibold text-white">3. Trách nhiệm người dùng</h2>
            <p className="mb-3">Người dùng có trách nhiệm:</p>
            <ul className={listClass}>
              <li>Cung cấp thông tin chính xác.</li>
              <li>Bảo mật tài khoản và thông tin đăng nhập.</li>
              <li>Chỉ kết nối các tài khoản và trang mà mình có quyền quản lý.</li>
              <li>Tuân thủ pháp luật và chính sách của các nền tảng tích hợp.</li>
            </ul>
          </section>

          <section aria-labelledby="hanh-vi-bi-nghiem-cam">
            <h2 id="hanh-vi-bi-nghiem-cam" className="mb-4 text-xl font-semibold text-white">4. Hành vi bị nghiêm cấm</h2>
            <ul className={listClass}>
              <li>Gửi spam hoặc tin nhắn trái phép.</li>
              <li>Thu thập dữ liệu khi không được phép.</li>
              <li>Phát tán nội dung lừa đảo hoặc độc hại.</li>
              <li>Xâm phạm quyền riêng tư của người khác.</li>
              <li>Sử dụng dịch vụ để vi phạm chính sách của Meta hoặc các nền tảng liên quan.</li>
            </ul>
          </section>

          <section aria-labelledby="dich-vu-ben-thu-ba">
            <h2 id="dich-vu-ben-thu-ba" className="mb-4 text-xl font-semibold text-white">5. Dịch vụ bên thứ ba</h2>
            <p>Ứng dụng có thể tích hợp Facebook, Instagram, WhatsApp và các dịch vụ bên thứ ba.</p>
            <p className="mt-3">Việc sử dụng các dịch vụ này phải tuân thủ điều khoản và chính sách tương ứng của từng nền tảng.</p>
          </section>

          <section aria-labelledby="quyen-so-huu-tri-tue">
            <h2 id="quyen-so-huu-tri-tue" className="mb-4 text-xl font-semibold text-white">6. Quyền sở hữu trí tuệ</h2>
            <p>Người dùng giữ quyền đối với nội dung thuộc sở hữu hợp pháp của mình. Quyền sở hữu phần mềm và các thành phần mã nguồn được xác định theo giấy phép áp dụng.</p>
          </section>

          <section aria-labelledby="gioi-han-trach-nhiem">
            <h2 id="gioi-han-trach-nhiem" className="mb-4 text-xl font-semibold text-white">7. Giới hạn trách nhiệm</h2>
            <p>Dịch vụ có thể bị gián đoạn do bảo trì, sự cố kỹ thuật hoặc thay đổi API của bên thứ ba.</p>
            <p className="mt-3">Trách nhiệm của các bên được xác định theo hợp đồng dịch vụ và quy định pháp luật hiện hành.</p>
          </section>

          <section aria-labelledby="cham-dut-dich-vu">
            <h2 id="cham-dut-dich-vu" className="mb-4 text-xl font-semibold text-white">8. Chấm dứt dịch vụ</h2>
            <p>Chúng tôi có thể hạn chế hoặc đình chỉ tài khoản vi phạm điều khoản, theo quy định pháp luật và thỏa thuận áp dụng.</p>
          </section>

          <section aria-labelledby="chinh-sach-quyen-rieng-tu">
            <h2 id="chinh-sach-quyen-rieng-tu" className="mb-4 text-xl font-semibold text-white">9. Chính sách quyền riêng tư</h2>
            <p>Việc xử lý dữ liệu được thực hiện theo chính sách tại:</p>
            <a className="mt-2 inline-block break-all text-orange-400 underline underline-offset-4 hover:text-orange-300" href="/privacy-policy">{siteUrl}/privacy-policy</a>
          </section>

          <section aria-labelledby="lien-he">
            <h2 id="lien-he" className="mb-4 text-xl font-semibold text-white">10. Liên hệ</h2>
            <ul className={listClass}>
              <li>Đơn vị vận hành: CyberDX</li>
              <li>Email: <a className="text-orange-400 underline underline-offset-4 hover:text-orange-300" href="mailto:support@cyberdx.tech">support@cyberdx.tech</a></li>
              <li>Website: <a className="text-orange-400 underline underline-offset-4 hover:text-orange-300" href={siteUrl}>{siteUrl}</a></li>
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
