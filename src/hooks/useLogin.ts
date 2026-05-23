import { useNavigation } from '@react-navigation/native';
import { SCREEN_ROUTES } from '@constants';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useUserStore } from '../store';
import { Alert } from 'react-native';

export const LoginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string().min(6, 'Too Short!').required('Required'),
});

export function useLogin() {
  const navigation = useNavigation<any>();
  const login = useUserStore((state) => state.login);

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: LoginSchema,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        await login({
          email: values.email.trim(),
          password: values.password,
        });
        Alert.alert('Success', 'Login successful!');
        // Note: Reset/Navigate is usually handled by stack conditional navigation on token or manually
        navigation.navigate(SCREEN_ROUTES.BOTTOM_TABS);
      } catch (error: any) {
        const errorMessage = error?.message || 'Invalid email or password';
        Alert.alert('Error', errorMessage);
      } finally {
        setSubmitting(false);
      }
    },
  });

  const goToRegister = () => {
    navigation.navigate(SCREEN_ROUTES.REGISTER);
  };

  return {
    formik,
    goToRegister,
  };
}
