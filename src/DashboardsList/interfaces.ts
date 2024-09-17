export interface Dashboard {
    FIIDDASHBOARD:                  number;
    FIIDUSUARIOCREADOR:             string;
    FCNOMBREGRUPO:                  string;
    FDFECHACREACION:                string;
    FCNOMBREDASHBOARD:              string;
    FCDESCRIPCION:                  string;
    FIIDUSUARIOULTIMAACTUALIZACION: null;
    FDFECHAULTIMAACTUALIZACION:     null;
    PATH:                           string;
}

export interface ResponseDataDashboard {
    Dashboards: Dashboard[];
    TotalPages: number;
    TotalRecords: number;
}