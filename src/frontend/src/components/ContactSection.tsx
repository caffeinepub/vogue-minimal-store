import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Facebook,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { SiX } from "react-icons/si";
import { toast } from "sonner";
import { useSubmitContactMessage } from "../hooks/useQueries";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const mutation = useSubmitContactMessage();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    try {
      await mutation.mutateAsync({ name, email, message });
      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
      toast.success("Message sent! We'll be in touch soon.");
    } catch {
      toast.error("Failed to send message. Please try again.");
    }
  };

  return (
    <section id="contact" className="py-20 bg-secondary">
      <div className="max-w-[1160px] mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-foreground mb-12"
        >
          Connect With Us
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="font-serif text-2xl font-bold text-foreground mb-2">
              Stay in Touch
            </h3>
            <p className="font-sans text-sm text-muted-foreground mb-8 leading-relaxed">
              We'd love to hear from you. Visit our flagship store or drop us a
              message.
            </p>
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <MapPin
                  size={16}
                  className="text-muted-foreground mt-0.5 flex-shrink-0"
                />
                <p className="font-sans text-sm text-muted-foreground">
                  14 Rue du Faubourg Saint-Honoré
                  <br />
                  75008 Paris, France
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone
                  size={16}
                  className="text-muted-foreground flex-shrink-0"
                />
                <p className="font-sans text-sm text-muted-foreground">
                  +33 1 42 65 00 00
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Mail
                  size={16}
                  className="text-muted-foreground flex-shrink-0"
                />
                <p className="font-sans text-sm text-muted-foreground">
                  hello@aura-studio.com
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button
                type="button"
                aria-label="Instagram"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Instagram size={18} />
              </button>
              <button
                type="button"
                aria-label="X (Twitter)"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <SiX size={16} />
              </button>
              <button
                type="button"
                aria-label="Facebook"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Facebook size={18} />
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {submitted ? (
              <div
                className="h-full flex flex-col items-center justify-center text-center py-16"
                data-ocid="contact.success_state"
              >
                <div className="w-12 h-12 border border-border flex items-center justify-center mb-6">
                  <Mail size={20} className="text-foreground" />
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                  Message Sent
                </h3>
                <p className="font-sans text-sm text-muted-foreground">
                  Thank you for reaching out. We'll reply within 24 hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-5"
                data-ocid="contact.dialog"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="contact-name"
                      className="font-sans text-xs tracking-[0.1em] uppercase text-muted-foreground"
                    >
                      Name
                    </Label>
                    <Input
                      id="contact-name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      required
                      className="border-border bg-background font-sans text-sm"
                      data-ocid="contact.input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="contact-email"
                      className="font-sans text-xs tracking-[0.1em] uppercase text-muted-foreground"
                    >
                      Email
                    </Label>
                    <Input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      required
                      className="border-border bg-background font-sans text-sm"
                      data-ocid="contact.input"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label
                    htmlFor="contact-message"
                    className="font-sans text-xs tracking-[0.1em] uppercase text-muted-foreground"
                  >
                    Message
                  </Label>
                  <Textarea
                    id="contact-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help you?"
                    required
                    rows={5}
                    className="border-border bg-background font-sans text-sm resize-none"
                    data-ocid="contact.textarea"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={mutation.isPending}
                  className="w-full bg-foreground text-primary-foreground font-sans text-xs font-medium tracking-[0.15em] uppercase py-6 hover:opacity-80 transition-opacity rounded-none"
                  data-ocid="contact.submit_button"
                >
                  {mutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-3.5 w-3.5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
