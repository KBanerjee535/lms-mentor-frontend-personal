import { Link } from 'react-router-dom';

import ButtonComponent from 'Components/Button/ButtonComponent';
import TextFieldComponent from 'Components/TextField/TextFieldComponent';
import EmailIcon from 'Icons/Email-Icon';
import { authRoutes } from 'Lib/Routes/AuthRoutes';
import useForgetPassword from './Hooks/useForgetPassword';
import {
  Container,
  Title,
  Text,
  Paper,
  Group,
  Anchor,
  Center,
  Box,
} from '@mantine/core';
import { FaArrowLeft } from 'react-icons/fa6';

export default function ForgetPassword() {
  const { forgetPasswordForm, onSubmit, forgetPasswordLoading } =
    useForgetPassword();

  return (
    <Container
      size={460}
      my={30}
      className='max-w-lg w-full flex flex-col justify-center items-center min-h-[calc(100vh-80px)]'>
      <Title
        ta='center'
        className='title'>
        Forgot your password?
      </Title>
      <Text
        c='dimmed'
        fz='sm'
        ta='center'
        mt='xs'>
        Enter your email to get a reset link
      </Text>
      <form onSubmit={forgetPasswordForm.onSubmit(onSubmit)}>
        <Paper
          withBorder
          shadow='md'
          p={30}
          radius='md'
          mt='xl'>
          <TextFieldComponent
            icon={<EmailIcon />}
            placeholder='Your email'
            validator={forgetPasswordForm.getInputProps('email')}
          />

          <Group
            justify='space-between'
            mt='lg'
            className='controls'>
            <Anchor
              c='dimmed'
              size='sm'
              className='control'>
              <Link
                to={authRoutes.auth.login.path}
                className='text-gray-500'>
                <Center inline>
                  {/* <BsArrowLeftShort size={20} /> */}
                  <FaArrowLeft size={20} />
                  <Box ml={5}>Back to the login page</Box>
                </Center>
              </Link>
            </Anchor>

            <ButtonComponent
              className='control'
              testId='login'
              type='submit'
              loading={forgetPasswordLoading}>
              Reset password
            </ButtonComponent>
          </Group>
        </Paper>
      </form>
    </Container>
  );
}
