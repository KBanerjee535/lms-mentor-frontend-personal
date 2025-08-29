import { Text, Anchor, Divider } from '@mantine/core';
import { footerStyles } from '../../../styles/footerStyles';

export default function Footer({ className }: { className?: string }) {
  const { classes } = footerStyles();
  return (
    <div className={className}>
      <footer className={`py-8 px-10 ${classes.footer}`}>
        <div className=' grid grid-cols-1 sm:grid-cols-2 gap-y-6'>
          <div>
            <h1 className='text-2xl mb-4 sm:mb-0'>Mentor-LMS</h1>
          </div>

          <div className='grid grid-cols-2 sm:grid-cols-3 gap-6'>
            <div>
              <Text className='mb-3 font-semibold'>Quick Links</Text>
              <Anchor
                href='/'
                className='block text-white mb-2 hover:underline'>
                Home
              </Anchor>
              <Anchor
                href='/about'
                className='block text-white mb-2 hover:underline'>
                About
              </Anchor>
              <Anchor
                href='/services'
                className='block text-white mb-2 hover:underline'>
                Services
              </Anchor>
              <Anchor
                href='/contact'
                className='block text-white mb-2 hover:underline'>
                Contact
              </Anchor>
            </div>

            <div>
              <Text className='mb-3 font-semibold'>Resources</Text>
              <Anchor
                href='/blog'
                className='block text-white mb-2 hover:underline'>
                Blog
              </Anchor>
              <Anchor
                href='/faq'
                className='block text-white mb-2 hover:underline'>
                FAQ
              </Anchor>
              <Anchor
                href='/support'
                className='block text-white mb-2 hover:underline'>
                Support
              </Anchor>
              <Anchor
                href='/privacy'
                className='block text-white mb-2 hover:underline'>
                Privacy Policy
              </Anchor>
            </div>

            {/* Social Media */}
            <div>
              <Text className='mb-3 font-semibold'>Social Media</Text>
              <Anchor
                href='https://twitter.com'
                className='block text-white mb-2 hover:underline'>
                Twitter
              </Anchor>
              <Anchor
                href='https://facebook.com'
                className='block text-white mb-2 hover:underline'>
                Facebook
              </Anchor>
              <Anchor
                href='https://linkedin.com'
                className='block text-white mb-2 hover:underline'>
                LinkedIn
              </Anchor>
              <Anchor
                href='https://instagram.com'
                className='block text-white mb-2 hover:underline'>
                Instagram
              </Anchor>
            </div>
          </div>
        </div>

        <Divider className='my-6 border-gray-600' />

        <Text
          size='sm'
          className='text-center'>
          © {new Date().getFullYear()} Mentor. All rights reserved.
        </Text>
      </footer>
    </div>
  );
}
