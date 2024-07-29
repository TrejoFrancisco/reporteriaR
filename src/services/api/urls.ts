import { env } from "@/src/config/env";

export const webServicesUrls = {
  auth: {
    login: `${env.BASE_URL}auth/login`,
  },
  menu: {
    all: `${env.BASE_URL}Users/GetMenus`,
  },
  users: {
    all: `${env.BASE_URL}Admin/GetUsers`,
  },
  role: {
    all: `${env.BASE_URL}Admin/GetRoles`,
  },
  group: {
    all: `${env.BASE_URL}Admin/GetGrupos`,
  },
};
