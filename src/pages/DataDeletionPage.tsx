const listClass = "list-disc space-y-2 pl-6";

export default function DataDeletionPage() {
  return (
    <div className="min-h-screen bg-[#0b0b0d] text-white font-['Geist',sans-serif]">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-5">
          <a href="/" className="text-xl font-semibold tracking-tight text-white">CyberDX</a>
          <a href="/" className="text-sm text-white/70 hover:text-white">Trang chủ</a>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-12 sm:py-20">
        <h1 className="text-3xl font-semibold leading-tight sm:text-4xl">HƯỚNG DẪN XÓA DỮ LIỆU NGƯỜI DÙNG</h1>
        <p className="mt-4 text-base leading-7 text-white/75">Người dùng có thể yêu cầu xóa dữ liệu cá nhân được lưu trữ bởi CyberDX.</p>

        <div className="mt-12 space-y-10 text-base leading-7 text-white/75">
          <section aria-labelledby="gui-email">
            <h2 id="gui-email" className="mb-4 text-xl font-semibold text-white">Cách 1: Gửi yêu cầu qua email</h2>
            <p>Gửi email đến <a className="text-orange-400 underline underline-offset-4 hover:text-orange-300" href="mailto:support@cyberdx.tech?subject=Data%20Deletion%20Request">support@cyberdx.tech</a> với tiêu đề:</p>
            <p className="mt-3 font-semibold text-white">Data Deletion Request</p>
            <p className="mb-3 mt-3">Nội dung bao gồm:</p>
            <ul className={listClass}>
              <li>Họ tên.</li>
              <li>Email đăng ký tài khoản.</li>
              <li>Thông tin tài khoản mạng xã hội liên quan.</li>
              <li>Nội dung yêu cầu xóa dữ liệu.</li>
            </ul>
          </section>

          <section aria-labelledby="ngat-ket-noi-facebook">
            <h2 id="ngat-ket-noi-facebook" className="mb-4 text-xl font-semibold text-white">Cách 2: Ngắt kết nối ứng dụng trên Facebook</h2>
            <ol className="list-decimal space-y-2 pl-6">
              <li>Đăng nhập Facebook.</li>
              <li>Truy cập Cài đặt và quyền riêng tư.</li>
              <li>Chọn Cài đặt.</li>
              <li>Truy cập Ứng dụng và trang web hoặc Tích hợp kinh doanh.</li>
              <li>Tìm CyberDX.</li>
              <li>Chọn Gỡ bỏ ứng dụng.</li>
            </ol>
            <p className="mt-3">Sau khi ngắt kết nối, người dùng có thể gửi yêu cầu xóa dữ liệu đã lưu qua email hỗ trợ.</p>
          </section>

          <section aria-labelledby="thoi-gian-xu-ly">
            <h2 id="thoi-gian-xu-ly" className="mb-4 text-xl font-semibold text-white">Thời gian xử lý</h2>
            <p>Yêu cầu sẽ được xác minh và xử lý trong vòng 3 ngày, phù hợp với quy định pháp luật.</p>
            <p className="mt-3">Dữ liệu thuộc phạm vi yêu cầu sẽ được xóa, ngoại trừ thông tin bắt buộc phải lưu giữ theo quy định pháp luật.</p>
          </section>

          <section aria-labelledby="lien-he">
            <h2 id="lien-he" className="mb-4 text-xl font-semibold text-white">Liên hệ</h2>
            <p>Email: <a className="text-orange-400 underline underline-offset-4 hover:text-orange-300" href="mailto:support@cyberdx.tech">support@cyberdx.tech</a></p>
          </section>
        </div>
      </main>

      <footer className="border-t border-white/10 px-6 py-6 text-center text-sm text-white/50">
        © {new Date().getFullYear()} CyberDX
      </footer>
    </div>
  );
}
