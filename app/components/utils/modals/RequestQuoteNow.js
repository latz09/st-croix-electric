'use client';

import { FiPhone, FiMail } from 'react-icons/fi';

const RequestQuoteNow = () => {
	return (
		<>
			<div className='bg-dark fixed bottom-0 left-0 right-0 z-50'>
				<div className='max-w-3xl mx-auto  text-light flex justify-around gap-2 items-center p-4 shadow-lg  '>
					<div className='w-full flex justify-around text-3xl'>
						<a href='tel:+16124309156' aria-label='Call (612) 430-9156' className='flex items-center gap-2'>
							<FiPhone className='text-secondary' />
						</a>
						<a
							href='mailto:office@stcroixelectricinc.com'
							aria-label='Email office@stcroixelectricinc.com'
							className='flex items-center gap-2'
						>
							<FiMail className='text-secondary' />
						</a>
					</div>
				</div>
			</div>
		</>
	);
};

export default RequestQuoteNow;
