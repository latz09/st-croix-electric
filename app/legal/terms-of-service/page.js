import Link from 'next/link';

const contactEmail = 'office@stcroixelectricinc.com';
const effectiveDate = 'December 10, 2026';

// Zoom SMS verification text: VERBATIM. Do not edit, interpolate or add markup inside.
// "St Croix Electric, Inc." (no period after St) is intentional.
const SMS_TERMS =
	'You agree to receive information messages (appointment reminders, account notifications, etc.) from St Croix Electric, Inc. Message frequency varies. Message and data rates may apply. For help, reply HELP or email us at office@stcroixelectricinc.com. You can opt out at any time by replying STOP.';

export const metadata = {
	title: 'Terms of Service',
};

const TermsOfService = () => {
	return (
		<div className='flex justify-center items-center  bg-primary/5  py-12'>
			<div className='max-w-4xl bg-white p-6 lg:p-12 rounded-sm shadow-lg bg-light'>
				<h1 className='text-2xl font-semibold mb-4'>
					Terms of Service for St. Croix Electric, Inc.
				</h1>
				<p className='mb-4'>Effective Date: {effectiveDate}</p>
				<p className='mb-4'>
					These Terms of Service govern your use of this website and our SMS
					(text message) program. By using this website or opting in to receive
					text messages from us, you agree to these terms.
				</p>

				<h2 className='text-xl font-semibold mb-2'>
					SMS / Text Messaging Program
				</h2>
				<p className='mb-4'>{SMS_TERMS}</p>

				<h2 className='text-xl font-semibold mb-2'>Purpose of Messages</h2>
				<p className='mb-4'>
					We send text messages to customers for customer service, appointment
					scheduling and reminders, estimates, invoices, and project
					communications. We do not send marketing messages unless you have
					separately agreed to receive them.
				</p>

				<h2 className='text-xl font-semibold mb-2'>Message Frequency</h2>
				<p className='mb-4'>
					Message frequency varies based on your account and project activity.
				</p>

				<h2 className='text-xl font-semibold mb-2'>Message and Data Rates</h2>
				<p className='mb-4'>
					Message and data rates may apply, depending on your mobile carrier and
					plan.
				</p>

				<h2 className='text-xl font-semibold mb-2'>Opting Out (STOP)</h2>
				<p className='mb-4'>
					You can opt out at any time by replying STOP to any message. After you
					reply STOP, you will receive one final message confirming that you
					have been unsubscribed, and no further messages will be sent unless
					you opt in again.
				</p>

				<h2 className='text-xl font-semibold mb-2'>Help (HELP)</h2>
				<p className='mb-4'>
					For help, reply HELP to any message, email us, or call us using the
					contact details below.
				</p>

				<h2 className='text-xl font-semibold mb-2'>Carrier Disclaimer</h2>
				<p className='mb-4'>
					Carriers are not liable for delayed or undelivered messages.
				</p>

				<h2 className='text-xl font-semibold mb-2'>Privacy</h2>
				<p className='mb-4'>
					Your information is handled as described in our{' '}
					<Link
						href='/legal/privacy-policy'
						className='font-bold underline hover:opacity-80'
					>
						Privacy Policy
					</Link>
					.
				</p>

				<h2 className='text-xl font-semibold mb-2'>Changes to These Terms</h2>
				<p className='mb-4'>
					We may update these Terms of Service from time to time. Changes will
					be posted on this page.
				</p>

				<h2 className='text-xl font-semibold mb-2'>Contact Us</h2>
				<p>
					<a
						href={`mailto:${contactEmail}`}
						className='font-bold hover:opacity-80'
					>
						{contactEmail}
					</a>
				</p>
				<p>
					<a href='tel:+16124309156' className='font-bold hover:opacity-80'>
						(612) 430-9156
					</a>
				</p>
			</div>
		</div>
	);
};

export default TermsOfService;
