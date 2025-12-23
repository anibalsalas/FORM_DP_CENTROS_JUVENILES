export interface FichaEntity {
    idFicha: number; // ID único de la ficha
    idSestablecmnt: number | null; // ID del establecimiento
    usuRegistro: string | null; // Usuario que registró la ficha
    fchRegistro: string | null; // Fecha de registro (ISO string)
    usuActualiza: string | null; // Usuario que actualizó la ficha
    fchActualiza: string | null; // Fecha de actualización (ISO string)
    estado: string | null; // Estado de la ficha
    codUnico: string | null; // Código único
    nomComisionado: string | null; // Nombre del comisionado
    dniComisionado: string | null; // DNI del comisionado
    celComisionado: string | null; // Celular del comisionado
    fchSupervision: string | null; // Fecha de supervisión (ISO string)
    fchSupervisionFin: string | null; // Fecha de fin de supervisión (ISO string)
    nomEntidad: string | null; // Nombre de la entidad
    departamento: string | null; // Departamento
    provincia: string | null; // Provincia
    distrito: string | null; // Distrito
    correoInstitucional: string | null; // Correo institucional
    telInstitucional: string | null; // Teléfono institucional
    nomUnidad: string | null; // Nombre de la unidad
    nomFuncioPca: string | null; // Nombre del funcionario PCA
    nivelPca: string | null; // Nivel A PCA
    
    nivelDetallePca: string | null; // Detalle del nivel E PCA
    cargoFuncioPca: string | null; // Cargo del funcionario PCA
    ocupacionFuncioPca: string | null; // Ocupación del funcionario PCA
    timeFuncioPca: string | null; // Tiempo del funcionario PCA
    timeFuncioDetallePca: string | null; // Detalle del tiempo del funcionario PCA
    correoFuncioPca: string | null; // Correo del funcionario PCA
    celFuncioPca: string | null; // Celular del funcionario PCA
    nomFuncioPantbc: string | null; // Nombre del funcionario JUVENILES
    nivelPantbc: string | null; // Nivel A JUVENILES
    nivelDetallePantbc: string | null; // Detalle del nivel E JUVENILES
    cargoFuncioPantbc: string | null; // Cargo del funcionario JUVENILES
    ocupacionFuncioPantbc: string | null; // Ocupación del funcionario JUVENILES
    timeFuncioPantbc: string | null; // Tiempo del funcionario JUVENILES
    timeFuncioDetallePantbc: string | null; // Detalle del tiempo del funcionario JUVENILES
    correoFuncioPantbc: string | null; // Correo del funcionario JUVENILES
    celFuncioPantbc: string | null; // Celular del funcionario JUVENILES
    nomFuncioEntrev: string | null; // Nombre del funcionario entrevistado
    aceptar: string | null; // Aceptar
    flagValidar: string | null; // Flag de validación
    usuValida: string | null; // Usuario que validó
    fchValida: string | null; // Fecha de validación (ISO string)

    txt_desc_depe_tde: string;
    txt_comisionado: string;
  }