import { LinkingOptions } from '@react-navigation/native';
import { SCREEN_ROUTES } from '@constants';

const linking: LinkingOptions<any> = {
  prefixes: ['taskmanager://'],
  config: {
    screens: {
      [SCREEN_ROUTES.BOTTOM_TABS]: {
        screens: {
          [SCREEN_ROUTES.HOME]: 'home',
          [SCREEN_ROUTES.SETTINGS]: 'settings',
          [SCREEN_ROUTES.MY_STATUS]: 'status',
          [SCREEN_ROUTES.PROFILE]: 'profile',
        },
      },
    },
  },
};

export default linking;
