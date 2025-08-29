import { Link } from 'react-router-dom';
import {
  Anchor,
  Checkbox,
  Container,
  Group,
  Paper,
  PasswordInput,
  TextInput,
  Title,
  Text,
} from '@mantine/core';

import ButtonComponent from '../../../Components/Button/ButtonComponent';
import { authRoutes } from 'Lib/Routes/AuthRoutes';
import useLogin from './Hooks/useLogin';

export default function LoginPage() {
  const { onSubmit, loadingStateForLogin, loginForm } = useLogin();
  return (
    <Container
      size={420}
      my={40}
      className='max-w-lg w-full flex flex-col justify-center items-center min-h-[calc(100vh-80px)]'>
      <div style={{ width: '100%' }}>
        <Title
          ta='center'
          className='title'>
          Welcome to <span className='text-blue-500'>Mentor LMS!</span>
        </Title>
        <Text
          c='dimmed'
          size='sm'
          ta='center'
          mt={5}>
          Do not have an account yet?{' '}
          <Link to={authRoutes.auth.register.path}>
            <Anchor
              size='sm'
              component='button'>
              Create account
            </Anchor>
          </Link>
        </Text>

        <form onSubmit={loginForm.onSubmit(onSubmit)}>
          <Paper
            withBorder
            shadow='md'
            p={30}
            mt={30}
            radius='md'>
            <TextInput
              label='Email'
              placeholder='Email'
              {...loginForm.getInputProps('email')}
              withAsterisk
              size='md'
            />

            <PasswordInput
              label='Password'
              placeholder='Password'
              {...loginForm.getInputProps('password')}
              withAsterisk
              mt='lg'
              size='md'
            />

            <Group
              justify='space-between'
              mt='lg'>
              <Checkbox label='Remember me' />
              <Link
                to={authRoutes.auth.forgetPassword.path}
                className='no-underline'>
                <Anchor
                  component='button'
                  size='sm'>
                  Forgot password?
                </Anchor>
              </Link>
            </Group>

            <ButtonComponent
              type='submit'
              mt='xl'
              loading={loadingStateForLogin}
              fullWidth={true}>
              Sign in
            </ButtonComponent>
          </Paper>
        </form>
      </div>
    </Container>
  );
}
