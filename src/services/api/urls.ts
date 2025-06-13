import { env } from "@/src/config/env";

export const webServicesUrls = {
  auth: {
    login: `${env.BASE_URL}auth/login`,
  },
  dashboard: {
    all: `${env.BASE_URL}Users/GetDashboard`,
    infoAll: `${env.BASE_URL_DASH}dashboards/getdashRT`,
  },
  menu: {
    all: `${env.BASE_URL}Users/GetMenus`,
  },
  group: {
    all: `${env.BASE_URL}Admin/GetGrupos`,
  },
  naturalPhonomenon: {
    flow: {
      protocolos: `${env.BASE_URL}PortalContingencias/GetProtocolos`,
      updateProtocolos: `${env.BASE_URL}PortalContingencias/UpdateStatusProtocolo`,
      flujosAlternos: `${env.BASE_URL}PortalContingencias/getFlujosAlternos`,
      updateFlujosAlternos: `${env.BASE_URL}PortalContingencias/updateFlujoAlterno`,
      q01Activo: `${env.BASE_URL}PortalContingencias/getQ01`,
      updateQ01Activo: `${env.BASE_URL}PortalContingencias/updateQ01`,
      ejecutivoDirecto: `${env.BASE_URL}PortalContingencias/getEjecutivoDirecto`,
      updateEjecutivoDirecto: `${env.BASE_URL}PortalContingencias/updateEjecutivoDirecto`,
      seguimientoSolicitudes: `${env.BASE_URL}PortalContingencias/getSeguimientoSolicitudes`,
      updateSeguimientoSolicitudes: `${env.BASE_URL}PortalContingencias/updateSeguimientoSolicitudes`,
    },
    automation: {
      all: `${env.BASE_URL}PortalContingencias/getAutomatizaciones`,
      toActive: `${env.BASE_URL}PortalContingencias/activaAutomatizaciones`,
      update: `${env.BASE_URL}PortalContingencias/editaAutomatizaciones`,
    },
    messages: {
      all: `${env.BASE_URL}PortalContingencias/MensajesTotales`,
      create: `${env.BASE_URL}PortalContingencias/registraMensaje`,
      delete: `${env.BASE_URL}PortalContingencias/eliminaMensaje`,
      update: `${env.BASE_URL}PortalContingencias/activaMensaje`,
    },
    ladas:{
      all: `${env.BASE_URL}PortalContingencias/getLadas`,
      delete: `${env.BASE_URL}PortalContingencias/eliminaLada`,
      cars:  `${env.BASE_URL}PortalContingencias/getCar`
    },
    logs: {
      all: `${env.BASE_URL}PortalContingencias/getLogs`,
    },
  },
  report: {
    all: `${env.BASE_URL}Users/GetReportes`,
    filter: `${env.BASE_URL}Users/GetInfoReportes`,
    listFilters: `${env.BASE_URL}Reportes/GetFiltros`,
    downloadExcel: `${env.BASE_URL}Reportes/ExportExcel`
  },
  role: {
    all: `${env.BASE_URL}Admin/GetRoles`,
  },
  users: {
    all: `${env.BASE_URL}Admin/GetUsers`,
    update: `${env.BASE_URL}Admin/UpdateUser`,
    create: `${env.BASE_URL}Admin/InsertUser`,
  },
};
