"use client";

import { IconAt, IconMail, IconPhone, IconPhoneCall } from "@tabler/icons-react";
import { CONTACT_PHONE } from "@/constants";
import ContactCard from "./contact-card";
import ContactForm from "./contact-form";
import Heading from "./heading";
import RevealOnScroll from "./reveal-on-scroll";

export default function ContactSection() {
	return (
		<section id="contact" className="section__content lg:mt-48">
			<RevealOnScroll>
				<Heading
					title="Book a free consultation."
					coloredText={["free", "consultation."]}
					subTitle="CONNECT WITH US"
					description="Let’s discuss strategies customized for your business success."
					position="left"
				/>
			</RevealOnScroll>

			<div className="flex flex-col gap-4 lg:flex-row">
				<div className="w-full lg:w-3/5">
					<RevealOnScroll>
						<ContactForm />
					</RevealOnScroll>
				</div>

				<div className="mt-12 flex w-full flex-col gap-6 lg:mt-10 lg:w-2/5">
					<RevealOnScroll>
						<ContactCard
							title="Send us an e-mail"
							description="In digital marketing, it all begins with a single email. The easiest way to reach us is through the form on this page, but if you’d rather send an email directly, just click the link below."
							value="contact@bridgestackstudio.com"
							headerIcon={IconAt}
							linkIcon={IconMail}
							linkPrefix="mailto:"
						/>
					</RevealOnScroll>

					<RevealOnScroll>
						<ContactCard
							title="Give us a call"
							description="Keen to chat? Give us a call on the number below and we’ll connect you with the right member of our team."
							value={CONTACT_PHONE}
							headerIcon={IconPhoneCall}
							linkIcon={IconPhone}
							linkPrefix="tel:"
						/>
					</RevealOnScroll>
				</div>
			</div>
		</section>
	);
}
