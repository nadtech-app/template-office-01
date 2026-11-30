"use client";
import { Send } from "lucide-react";
import { site } from "@/lib/data";

// No backend: the form composes an email to the contact address.
export default function ContactForm() {
  return (
    <form
      className="rounded-[20px] bg-white p-6 md:p-10"
      onSubmit={(e) => {
        e.preventDefault();
        const d = new FormData(e.currentTarget);
        const body = `Họ tên: ${d.get("name")}\nĐiện thoại: ${d.get("phone")}\nEmail: ${d.get("email")}\n\n${d.get("message")}`;
        window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent("Liên hệ từ website BuffGreen")}&body=${encodeURIComponent(body)}`;
      }}
    >
      <p className="mb-1 text-xl font-semibold text-black">Thông tin liên hệ</p>
      <p className="mb-5 text-sm">Nếu bạn có bất kỳ câu hỏi nào, vui lòng liên hệ với chúng tôi:</p>
      <div className="grid gap-3 md:grid-cols-2">
        <input required name="name" maxLength={100} placeholder="Họ tên (*)" className="rounded-[25px] border border-line px-4 py-2.5" />
        <input required name="phone" maxLength={30} placeholder="Số điện thoại (*)" className="rounded-[25px] border border-line px-4 py-2.5" />
        <input name="email" type="email" maxLength={100} placeholder="Email..." className="rounded-[25px] border border-line px-4 py-2.5 md:col-span-2" />
        <textarea required name="message" rows={5} placeholder="Nội dung liên hệ (*)" className="rounded-[20px] border border-line px-4 py-2.5 md:col-span-2" />
      </div>
      <button className="btn-primary mt-4"><Send size={16} /> Gửi ngay</button>
    </form>
  );
}
