import { Link } from 'react-router-dom';
import { useDisclosure } from '@mantine/hooks';
import {
  Container,
  Modal,
  PasswordInput,
  Title,
  Text,
  Anchor,
  Paper,
} from '@mantine/core';
import { LuUser } from 'react-icons/lu';

import ButtonComponent from '../../../Components/Button/ButtonComponent';
import TextFieldComponent from 'Components/TextField/TextFieldComponent';
import EmailIcon from 'Icons/Email-Icon';
import { authRoutes } from 'Lib/Routes/AuthRoutes';
import useRegister from './Hooks/useRegister';
import ConfirmationModal from 'Components/ConfirmationModal/ConfirmationModal';

export default function RegisterPage() {
  const [
    emailConfirmationModal,
    { open: emailConfirmationModalOpen, close: emailConfirmationModalClose },
  ] = useDisclosure(false);

  const { registerForm, onSubmit, registerLoadingState } = useRegister({
    emailVerificationModal: emailConfirmationModalOpen,
  });

  return (
    <Container
      size={420}
      my={40}
      className='max-w-lg w-full flex flex-col justify-center items-center min-h-[calc(100vh-80px)]'>
      <div style={{ width: '100%' }}>
        <Title
          ta='center'
          className='title'>
          Create a new account
        </Title>
        <Text
          c='dimmed'
          size='sm'
          ta='center'
          mt={5}>
          Already have an account ?{' '}
          <Link to={authRoutes.auth.login.path}>
            <Anchor
              size='sm'
              component='button'>
              Sign in
            </Anchor>
          </Link>
        </Text>
        <form onSubmit={registerForm.onSubmit(onSubmit)}>
          <Paper
            withBorder
            shadow='md'
            p={30}
            mt={30}
            radius='md'>
            <TextFieldComponent
              validator={registerForm.getInputProps('email')}
              icon={<EmailIcon />}
              placeholder='Email ID'
            />

            <TextFieldComponent
              validator={registerForm.getInputProps('username')}
              icon={<LuUser className='w-6 h-6' />}
              placeholder='User Name'
            />

            <PasswordInput
              {...registerForm.getInputProps('password')}
              className='mb-4'
              size='lg'
              placeholder='Password'
            />
            <PasswordInput
              {...registerForm.getInputProps('confirmPassword')}
              className='mb-4'
              size='lg'
              placeholder='Confirm Password'
            />

            <div className='flex w-full pt-5'>
              <ButtonComponent
                loading={registerLoadingState}
                type='submit'>
                Sign up
              </ButtonComponent>
            </div>
          </Paper>
        </form>
        <Modal
          opened={emailConfirmationModal}
          onClose={emailConfirmationModalClose}
          centered>
          <ConfirmationModal
            title='Check your email!'
            isSubmitButton={false}
            description=' Please click on the link that has just sent to your email account
              to verify your email and continue the registration process'
            isCancelButton={false}
          />
        </Modal>
      </div>
    </Container>
  );
}
