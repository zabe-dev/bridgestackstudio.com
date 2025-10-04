import { IconAt, IconMail, IconPhone, IconPhoneCall } from "@tabler/icons-react";
import { ContactCardContent } from "@/types";

export const contactCardContent: ContactCardContent[] = [
	{
		title: "Send us an e-mail",
		description:
			"In digital marketing, it all begins with a single email. The easiest way to reach us is through the form on this page, but if you’d rather send an email directly, just click the link below.",
		value: "contact@bridgestackstudio.com",
		headerIcon: IconAt,
		linkIcon: IconMail,
		linkPrefix: "mailto:",
	},
	{
		title: "Give us a call",
		description:
			"Keen to chat? Give us a call on the number below and we’ll connect you with the right member of our team.",
		value: "+15026501044",
		headerIcon: IconPhoneCall,
		linkIcon: IconPhone,
		linkPrefix: "tel:",
	},
];
