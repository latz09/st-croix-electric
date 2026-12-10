// Variables to be updated for each client
const businessName = "St Croix Electric";
const contactEmail = 'office@stcroixelectricinc.com';
const effectiveDate = 'December 10, 2026';

// Zoom SMS verification text: VERBATIM. Do not edit, interpolate or add markup inside.
const SMS_USE =
	'St. Croix Electric uses SMS messaging for customer service, appointment scheduling, estimates, invoices, and project communications. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for assistance.';
const SMS_OPT_IN_NOT_SHARED =
	'Mobile opt-in information, including phone numbers and SMS consent, will not be shared with third parties for marketing purposes. We use it only to send the messages you asked for.';
const SMS_NO_THIRD_PARTY =
	'No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. All other categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.';

export const metadata = {
	title: 'Privacy Policy',
};

const PrivacyPolicy = () => {
	return (
		<div className='flex justify-center items-center  bg-primary/5  py-12'>
			<div className='max-w-4xl bg-white p-6 lg:p-12 rounded-sm shadow-lg bg-light'>
				<h1 className='text-2xl font-semibold mb-4'>
					Privacy Policy for {businessName}
				</h1>
				<p className='mb-4'>Effective Date: {effectiveDate}</p>
				<p className='mb-4'>
					At {businessName}, we are committed to protecting the privacy and
					security of our clients and website visitors. This Privacy Policy
					outlines the types of information we collect, how we use it, and the
					measures we take to protect it.
				</p>

				<h2 className='text-xl font-semibold mb-2'>
					Information Collection and Use
				</h2>
				<p className='mb-4'>
					We collect information to provide better services to all our users.
					The types of personal information we collect include:
				</p>
				<ul className='list-disc list-inside mb-4'>
					<li>
						<strong>Contact Information:</strong> Name, email address, phone
						number, and any other contact information you provide when you fill
						out contact forms, subscribe to newsletters, or interact with our
						services.
					</li>
					<li>
						<strong>Session Information:</strong> Information about your
						interactions with our website, including IP addresses, browser
						types, language, access times, and referring website addresses. This
						information is collected through cookies and similar technologies to
						improve our service and user experience.
					</li>
				</ul>

				<h2 className='text-xl font-semibold mb-2'>
					How We Use Your Information
				</h2>
				<p className='mb-4'>
					The information we collect is used in the following ways:
				</p>
				<ul className='list-disc list-inside mb-4'>
					<li>
						To provide, maintain, and improve our services, including to respond
						to your inquiries or fulfill your requests.
					</li>
					<li>
						To communicate with you about our services, including updates,
						offers, and promotions.
					</li>
					<li>
						To understand how our services are used and to help us improve our
						website and offerings.
					</li>
				</ul>

				<h2 className='text-xl font-semibold mb-2'>Sharing of Information</h2>
				<p className='mb-4'>
					We do not sell, trade, or rent your personal identification
					information to others. We may share generic aggregated demographic
					information not linked to any personal identification information
					regarding visitors and users with our business partners, trusted
					affiliates, and advertisers for the purposes outlined above.
				</p>

				<h2 className='text-xl font-semibold mb-2'>SMS / Text Messaging</h2>
				<p className='mb-4'>{SMS_USE}</p>
				<p className='mb-4'>{SMS_OPT_IN_NOT_SHARED}</p>
				<p className='mb-4'>{SMS_NO_THIRD_PARTY}</p>

				<h2 className='text-xl font-semibold mb-2'>Security</h2>
				<p className='mb-4'>
					We are committed to ensuring that your information is secure. In order
					to prevent unauthorized access or disclosure, we have put in place
					suitable physical, electronic, and managerial procedures to safeguard
					and secure the information we collect online.
				</p>

				<h2 className='text-xl font-semibold mb-2'>Your Choices</h2>
				<p className='mb-4'>
					You can choose not to provide us with certain information, but that
					may result in you being unable to use certain features of our website.
					You can also opt out of receiving marketing communications from us at
					any time by following the unsubscribe link or instructions provided in
					any email we send.
				</p>

				<h2 className='text-xl font-semibold mb-2'>
					Changes to This Privacy Policy
				</h2>
				<p className='mb-4'>
					{businessName} reserves the right to update or change our Privacy
					Policy at any time. We will notify you of any changes by posting the
					new Privacy Policy on this page. You are advised to review this
					Privacy Policy periodically for any changes.
				</p>

				<h2 className='text-xl font-semibold mb-2'>Contact Us</h2>
				<p>
					If you have any questions about this Privacy Policy, please contact us
					at{' '}
					<a
						href={`mailto:${contactEmail}`}
						className='font-bold hover:opacity-80'
					>
						{' '}
						{contactEmail}
					</a>{' '}
					.
				</p>
			</div>
		</div>
	);
};

export default PrivacyPolicy;
