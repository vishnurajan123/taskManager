import { useState } from 'react';
import { Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SCREEN_ROUTES } from '@constants';
import { launchCamera, launchImageLibrary, Asset } from 'react-native-image-picker';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useUserStore } from '@store';

export const RegisterSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Email is required'),
  name: Yup.string().min(2, 'Too Short!').required('Name is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Please confirm your password'),
});

export function useRegister() {
  const navigation = useNavigation<any>();
  const register = useUserStore((state) => state.register);
  const [profileImage, setProfileImage] = useState<Asset | null>(null);
  const [profileImageError, setProfileImageError] = useState<string | null>(null);

  const formik = useFormik({
    initialValues: {
      email: '',
      name: '',
      password: '',
      confirmPassword: '',
    },
    validationSchema: RegisterSchema,
    onSubmit: async (values, { setSubmitting }) => {
      // Validate profile image first — bail before any API call
      if (!profileImage?.uri) {
        setProfileImageError('Please select a profile picture');
        setSubmitting(false);
        return;
      }
      setProfileImageError(null);

      try {
        // Single register call — image + user data sent together
        await register({
          name: values.name,
          email: values.email,
          password: values.password,
          image: {
            uri: profileImage.uri,
            type: profileImage.type,
            fileName: profileImage.fileName,
          },
        });

        // User is now authenticated — navigate to main app
        navigation.navigate(SCREEN_ROUTES.BOTTOM_TABS);
        formik.resetForm();
        setProfileImage(null);
        setProfileImageError(null);
      } catch (error: any) {
        const errorMessage =
          error?.response?.data?.message || error?.message || 'Something went wrong';
        Alert.alert('Registration Failed', errorMessage);
        console.log('Register error:', errorMessage);
      } finally {
        setSubmitting(false);
      }
    },
  });

  const selectImage = () => {
    Alert.alert('Profile Picture', 'Choose an option', [
      {
        text: 'Camera',
        onPress: () => {
          launchCamera({ mediaType: 'photo', quality: 0.5 }, (response) => {
            if (response.assets && response.assets.length > 0) {
              setProfileImage(response.assets[0]);
              setProfileImageError(null);
            }
          });
        },
      },
      {
        text: 'Gallery',
        onPress: () => {
          launchImageLibrary({ mediaType: 'photo', quality: 0.5 }, (response) => {
            if (response.assets && response.assets.length > 0) {
              setProfileImage(response.assets[0]);
              setProfileImageError(null);
            }
          });
        },
      },
      {
        text: 'Cancel',
        style: 'cancel',
      },
    ]);
  };

  const goToLogin = () => {
    navigation.navigate(SCREEN_ROUTES.LOGIN);
  };

  return {
    formik,
    profileImage,
    profileImageError,
    selectImage,
    goToLogin,
  };
}
