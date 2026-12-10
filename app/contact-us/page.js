
import {
	Heading,
	Paragraph,
	SubHeading,
} from '../components/utils/typography/Typography';
import { FiPhone, FiMail } from 'react-icons/fi';
import AnimateUp from '../components/utils/animations/AnimateUp';
import PageContainer from '../components/utils/animations/PageContainer';

export const metadata = {
	title: 'Contact Us',
	description: 'Call or email St. Croix Electric.',
};

const ContactUsPage = async () => {


	return (
		<PageContainer>
			<div className='max-w-7xl  mx-auto px-2 lg:px-4 py-12 grid place-items-center'>
				<Heading type='primary' text='Contact Us' />

				<div className='mt-12 border border-dark/20 p-4 lg:p-8 rounded-sm shadow-md lg:w-3/4 mx-auto grid place-items-center text-center'>
					<Paragraph
						text="Call or email us and we'll be happy to help with your project or set up a free estimate."
						type='primary'
					/>
				</div>
				<AnimateUp>
					<div className='mt-24 grid place-items-center'>
						<SubHeading type='primary' text='Reach Out Directly' />
						<div>
							<div className='mt-4 space-y-4 grid place-items-center'>
								<a
									href={`tel:+16124309156`}
									className='flex items-center hover:underline'
								>
									<FiPhone className='h-6 w-6 text-dark mr-3' />
									<span className='text-lg text-dark/80 hover:text-dark'>
										(612) 430-9156
									</span>
								</a>
								<a
									href={`mailto:office@stcroixelectricinc.com`}
									className='flex items-center hover:underline mt-4'
								>
									<FiMail className='h-6 w-6 text-dark mr-3' />
									<span className='text-lg text-dark/80 hover:text-dark'>
										office@stcroixelectricinc.com
									</span>
								</a>
							</div>
						</div>
					</div>
				</AnimateUp>

			</div>
		</PageContainer>
	);
};

export default ContactUsPage;

export const revalidate = 10;
