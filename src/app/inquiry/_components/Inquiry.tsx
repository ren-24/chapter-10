"use client";

import { useState } from "react";
import "../Inquiry.css"

export default function Inquiry() {
  type Form = {
    name: string,
    email: string,
    message: string
  };

  const [form, setForm] = useState<Form>({
    name: "",
    email: "",
    message: ""
  });

  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<Form>>({});
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value
    }))
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors: Partial<Form> = {};

    if (!form.name) newErrors.name = "お名前は必須です。";
    else if (form.name.length > 30) newErrors.name = "お名前は30文字以内で入力してください。";

    if (!form.email) newErrors.email = "メールアドレスは必須です。";
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "メールアドレスの形式が正しくありません。";

    if (!form.message) newErrors.message = "本文は必須です。";
    else if (form.message.length > 500) newErrors.message = "本文は500文字以内で入力してください。";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      return;
    }
    setIsLoading(true);

    try {
      const res = await fetch(
        "https://1hmfpsvto6.execute-api.ap-northeast-1.amazonaws.com/dev/contacts",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form)
        }
      )
      const data = await res.json();
      alert("送信しました。");
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      alert("送信に失敗しました。");
    } finally {
      setIsLoading(false);
    }
  }
    return (
      <main>
      <h1 className="title">問合わせフォーム</h1>
      <form onSubmit={handleSubmit}>
        {errors.name && <p className="errorMessage">{errors.name}</p>}
        <div className="name">お名前
          <input
            className="name_box"
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            disabled={isLoading}
          />
        </div>
        {errors.email && <p className="errorMessage">{errors.email}</p>}
        <div className="email">メールアドレス
          <input
            className="email_box"
            type="text"
            name="email"
            value={form.email}
            onChange={handleChange}
            disabled={isLoading}
          />
        </div>
        {errors.message && <p className="errorMessage">{errors.message}</p>}
        <div className="message">本文
          <textarea
            className="message_box"
            name="message"
            value={form.message}
            onChange={handleChange}
            disabled={isLoading}
          />
        </div>
        <div className="buttons">
          <button className="submit" type="submit" disabled={isLoading}>送信</button>
          <button className="clear" type="button" onClick={() => setForm({ name: "", email: "", message: "" })} disabled={isLoading}>クリア</button>
        </div>
      </form>
    </main>
    )
  }