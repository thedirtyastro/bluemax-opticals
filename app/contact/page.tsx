import type { Metadata } from "next";
import { Frame } from "@/components/Frame";
import { Visit } from "@/components/Visit";

export const metadata: Metadata = {
  title: "Contact Bluemax Opticals Whitefield",
  description: "Call, WhatsApp or visit Bluemax Opticals in Whitefield, Bengaluru.",
};

export default function Contact() {
  return <Frame><Visit /></Frame>;
}
