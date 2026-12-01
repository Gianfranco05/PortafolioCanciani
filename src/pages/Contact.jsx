import { useRef, useState } from "react";
import { FaGithub, FaLinkedin, FaMapMarkerAlt, FaWhatsapp, FaInstagram, FaCheckCircle, FaExclamationCircle } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { HiOutlineArrowRight } from "react-icons/hi";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import PageShell from "../components/ui/PageShell";
import PageHeader from "../components/ui/PageHeader";
import Reveal from "../components/ui/Reveal";
import Window from "../components/ui/Window";
import NodeGraph from "../components/graphics/NodeGraph";
import { BTN_PRIMARY, BTN_SQUARE, CELLS, CONTAINER, EYEBROW, inputClass } from "../components/ui/styles";
import { contactGraph } from "../data/graphs";
import { WOLOLO_EVENT } from "../components/WololoEgg";
import useLang from "../i18n/useLang";
import useDocumentMeta from "../i18n/useDocumentMeta";

const TEXT = {
  es: {
    metaTitle: "Contacto",
    metaDescription: "Escribile a Gianfranco Canciani por el formulario, por mail o por WhatsApp. Proyectos, propuestas docentes o simplemente conectar.",
    title: "Ponte en Contacto",
    talk: "Hablemos",
    intro: "¿Tienes un proyecto en mente, una propuesta docente o simplemente quieres conectar? Estaré encantado de leerte.",
    socials: "Redes Sociales",
    locationLabel: "Ubicación",
    location: "Mendoza, Argentina",
    formTitle: "nuevo-mensaje",
    sentTitle: "¡Mensaje enviado!",
    sentText: "Gracias por escribirme, te respondo a la brevedad.",
    name: "Nombre Completo",
    namePlaceholder: "Ej. Jack Ross",
    email: "Correo Electrónico",
    message: "Mensaje",
    messagePlaceholder: "Cuéntame sobre tu proyecto...",
    errName: "El nombre es obligatorio",
    errEmailRequired: "El email es obligatorio",
    errEmailInvalid: "Email no válido",
    errMessage: "El mensaje no puede estar vacío",
    errSendBefore: "Hubo un error al enviar el mensaje. Podés escribirme directo por ",
    errSendAfter: ".",
    sending: "Enviando...",
    send: "Enviar Mensaje",
    or: "o",
    whatsapp: "Escríbeme por WhatsApp",
    jack: "🚢 Jack... había lugar para los dos en la puerta.",
  },
  en: {
    metaTitle: "Contact",
    metaDescription: "Get in touch with Gianfranco Canciani through the form, email or WhatsApp. Projects, teaching proposals or just to connect.",
    title: "Get in Touch",
    talk: "Let's talk",
    intro: "Have a project in mind, a teaching proposal, or just want to connect? I'd love to hear from you.",
    socials: "Social Media",
    locationLabel: "Location",
    location: "Mendoza, Argentina",
    formTitle: "new-message",
    sentTitle: "Message sent!",
    sentText: "Thanks for reaching out, I'll get back to you shortly.",
    name: "Full Name",
    namePlaceholder: "e.g. Jack Ross",
    email: "Email",
    message: "Message",
    messagePlaceholder: "Tell me about your project...",
    errName: "Name is required",
    errEmailRequired: "Email is required",
    errEmailInvalid: "Invalid email",
    errMessage: "The message can't be empty",
    errSendBefore: "There was an error sending your message. You can write to me directly on ",
    errSendAfter: ".",
    sending: "Sending...",
    send: "Send Message",
    or: "or",
    whatsapp: "Message me on WhatsApp",
    jack: "🚢 Jack... there was room for both of us on that door.",
  },
};

const FORM_URL = "https://formspree.io/f/xeedoklk";
const WHATSAPP_URL = "https://wa.me/5492616811044";

const validarEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const socialLinks = [
  { href: "https://github.com/Gianfranco05", icon: FaGithub, hoverClass: "hover:bg-stone-700 hover:text-white", label: "GitHub" },
  { href: "https://www.linkedin.com/in/gianfranco-canciani-6a5189255", icon: FaLinkedin, hoverClass: "hover:bg-stone-700 hover:text-white", label: "LinkedIn" },
  { href: "https://instagram.com/gianfranco.c05", icon: FaInstagram, hoverClass: "hover:bg-pink-600 hover:border-pink-600 hover:text-white", label: "Instagram" },
];

function InfoCell({ icon: Icon, iconClass = "text-stone-300", label, children }) {
  return (
    <div className="surface flex items-center gap-4 p-6">
      <Icon aria-hidden="true" className={`h-6 w-6 shrink-0 ${iconClass}`} />
      <div className="min-w-0">
        <p className={EYEBROW}>{label}</p>
        <p className="break-words text-white">{children}</p>
      </div>
    </div>
  );
}

function Field({ id, label, error, children }) {
  return (
    <div className="min-w-0 space-y-2">
      <label htmlFor={id} className="block text-sm font-semibold text-stone-300">{label}</label>
      {children}
      {error && <p id={`${id}-error`} className="text-sm text-red-400">{error}</p>}
    </div>
  );
}

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const { lang } = useLang();
  const t = TEXT[lang];
  useDocumentMeta({ title: t.metaTitle, description: t.metaDescription });
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");
  const [errores, setErrores] = useState({});

  // Easter egg: si escribís "Jack Ross" en el nombre... 🚢
  const [jackEgg, setJackEgg] = useState(false);
  // Easter egg: escribir "wololo" en el mensaje también vale (para mobile, sin teclado físico)
  const wololoSentRef = useRef(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errores[name]) {
      setErrores((prev) => ({ ...prev, [name]: "" }));
    }
    if (name === "name") {
      if (value.trim().toLowerCase() === "jack ross") {
        setJackEgg(true);
        setTimeout(() => setJackEgg(false), 5000);
      } else {
        setJackEgg(false);
      }
    }
    if (name === "message") {
      const hasWololo = value.toLowerCase().includes("wololo");
      if (hasWololo && !wololoSentRef.current) {
        wololoSentRef.current = true;
        window.dispatchEvent(new Event(WOLOLO_EVENT));
      } else if (!hasWololo) {
        wololoSentRef.current = false;
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nuevosErrores = {};
    if (!formData.name.trim()) nuevosErrores.name = t.errName;
    if (!formData.email.trim()) nuevosErrores.email = t.errEmailRequired;
    else if (!validarEmail(formData.email)) nuevosErrores.email = t.errEmailInvalid;
    if (!formData.message.trim()) nuevosErrores.message = t.errMessage;

    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores);
      return;
    }

    setErrores({});
    setStatus("loading");

    try {
      const res = await fetch(FORM_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const fieldProps = (name) => ({
    id: name,
    name,
    value: formData[name],
    onChange: handleChange,
    className: inputClass(Boolean(errores[name])),
    "aria-invalid": errores[name] ? true : undefined,
    "aria-describedby": errores[name] ? `${name}-error` : undefined,
  });

  return (
    <PageShell>
      <PageHeader
        eyebrow={t.talk}
        title={t.title}
        lead={t.intro}
        art={<NodeGraph {...contactGraph} lang={lang} />}
      />

      <div className={`${CONTAINER} mt-16 grid grid-cols-1 items-start gap-6 lg:grid-cols-5`}>
        {/* Información */}
        <Reveal className={`${CELLS} min-w-0 grid-cols-1 lg:col-span-2`}>
          <InfoCell icon={MdOutlineEmail} label="Email">
            <a href="mailto:gianfrancocanciani@gmail.com" className="hover:text-stone-300 transition-colors">
              gianfrancocanciani@gmail.com
            </a>
          </InfoCell>
          <InfoCell icon={FaMapMarkerAlt} label={t.locationLabel}>
            {t.location}
          </InfoCell>
          <InfoCell icon={FaWhatsapp} iconClass="text-green-400" label="WhatsApp">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition-colors">
              +54 9 261 681 1044
            </a>
          </InfoCell>
          <div className="surface p-6">
            <p className={`mb-3 ${EYEBROW}`}>{t.socials}</p>
            <div className="flex gap-2">
              {socialLinks.map(({ href, icon: Icon, hoverClass, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${BTN_SQUARE} ${hoverClass}`}
                  aria-label={label}
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Formulario */}
        <Reveal className="min-w-0 lg:col-span-3" delay={0.1}>
          <Window title={t.formTitle} badge="Formspree">
            {status === "success" ? (
              <motion.div
                role="status"
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="flex min-h-80 flex-col items-center justify-center py-12 text-center"
              >
                <FaCheckCircle aria-hidden="true" className="mb-6 text-6xl text-green-400" />
                <h3 className="mb-2 text-2xl font-semibold text-white">{t.sentTitle}</h3>
                <p className="text-lg text-stone-400">{t.sentText}</p>
              </motion.div>
            ) : (
              <>
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field id="name" label={t.name} error={errores.name}>
                      <input type="text" {...fieldProps("name")} placeholder={t.namePlaceholder} />
                      <AnimatePresence>
                        {jackEgg && (
                          <motion.p
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="text-xs italic text-stone-400"
                          >
                            {t.jack}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </Field>
                    <Field id="email" label={t.email} error={errores.email}>
                      <input type="email" {...fieldProps("email")} placeholder="jack.ross@ejemplo.com" />
                    </Field>
                  </div>

                  <Field id="message" label={t.message} error={errores.message}>
                    <textarea rows="6" {...fieldProps("message")} className={`${inputClass(Boolean(errores.message))} resize-none`} placeholder={t.messagePlaceholder} />
                  </Field>

                  {status === "error" && (
                    <div role="alert" className="flex items-center gap-3 rounded border border-red-700/50 bg-red-900/30 px-4 py-3 text-red-300">
                      <FaExclamationCircle aria-hidden="true" className="shrink-0" />
                      <p className="text-sm">
                        {t.errSendBefore}
                        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-green-400 hover:underline">WhatsApp</a>
                        {t.errSendAfter}
                      </p>
                    </div>
                  )}

                  <button type="submit" disabled={status === "loading"} className={`${BTN_PRIMARY} w-full`}>
                    {status === "loading" ? (
                      <>
                        <span aria-hidden="true" className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-stone-950/30 border-t-stone-950 motion-reduce:animate-none" />
                        {t.sending}
                      </>
                    ) : (
                      <>
                        {t.send}
                        <HiOutlineArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </form>

                <p className="my-6 flex items-center gap-4 text-sm text-stone-400 before:h-px before:flex-1 before:bg-stone-700/70 after:h-px after:flex-1 after:bg-stone-700/70">
                  {t.or}
                </p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine inline-flex w-full items-center justify-center gap-3 rounded bg-green-600 px-5 py-3 text-sm font-semibold text-[#fff] transition-colors hover:bg-green-500"
                >
                  <FaWhatsapp size={20} />
                  {t.whatsapp}
                </a>
              </>
            )}
          </Window>
        </Reveal>
      </div>
    </PageShell>
  );
}
