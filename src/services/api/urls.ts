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
    update: `${env.BASE_URL}Admin/UpdateUser`,
    create: `${env.BASE_URL}Admin/InsertUser`,
  },
  role: {
    all: `${env.BASE_URL}Admin/GetRoles`,
  },
  group: {
    all: `${env.BASE_URL}Admin/GetGrupos`,
  },
};
