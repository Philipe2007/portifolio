import { useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";
import { SectionLabel } from "./SectionLabel";

const EMAILJS_SERVICE_ID = "service_123";
const EMAILJS_TEMPLATE_ID = "template_123";
const EMAILJS_PUBLIC_KEY = "mTkfK1WJQ_5nyAJ_g";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z
    .string()
    .trim()
    .min(10, "Phone is too short")
    .max(15, "Phone is too long"),
  message: z.string().trim().min(1, "Message is required").max(2000),
}).required();

export const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }

    setLoading(true);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: parsed.data.name,
          email: parsed.data.email,
          phone: parsed.data.phone,
          message: parsed.data.message,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );

      toast.success("Message received. I will be in touch shortly.");

      setForm({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (err) {
      console.error("EmailJS error:", err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-32 md:py-44">
      <div className="absolute inset-0 gradient-radial pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative">
        <SectionLabel number="05" label="Correspondence" />

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-display text-4xl md:text-6xl lg:text-7xl text-beige leading-[1.05] max-w-3xl mb-6"
        >
          Begin a{" "}
          <em className="text-gold-gradient not-italic">conversation</em>.
        </motion.h2>

        <p className="text-foreground/65 max-w-xl font-light mb-16">
          Considering a new project, or simply curious? Leave a note — every
          message is read and answered personally.
        </p>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="grid md:grid-cols-2 gap-x-10 gap-y-10"
        >
          {[
            { k: "name", label: "Your Name", type: "text" },
            { k: "email", label: "Your Email", type: "email" },
            { k: "phone", label: "Phone Number", type: "tel" },
          ].map((f) => (
            <div key={f.k} className="relative">
              <label className="block text-[10px] uppercase tracking-luxe text-foreground/60 mb-3">
                {f.label}
              </label>
              <input
                type={f.type}
                value={(form as any)[f.k]}
                onChange={(e) =>
                  setForm({ ...form, [f.k]: e.target.value })
                }
                maxLength={f.k === "email" ? 255 : f.k === "phone" ? 15 : 100}
                className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-beige font-light transition-colors duration-500"
              />
            </div>
          ))}

          <div className="md:col-span-2">
            <label className="block text-[10px] uppercase tracking-luxe text-foreground/60 mb-3">
              Your Message
            </label>
            <textarea
              rows={5}
              maxLength={2000}
              value={form.message}
              onChange={(e) =>
                setForm({ ...form, message: e.target.value })
              }
              className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-beige font-light resize-none transition-colors duration-500"
            />
          </div>

          <div className="md:col-span-2 flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="group inline-flex items-center gap-4 border border-gold/50 px-10 py-4 text-xs uppercase tracking-luxe text-beige hover:bg-gold hover:text-primary-foreground transition-all duration-700 disabled:opacity-50"
            >
              {loading ? "Sending…" : "Send Message"}
              <span className="inline-block w-8 h-px bg-current group-hover:w-12 transition-all duration-500" />
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
};