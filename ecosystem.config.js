module.exports = {
    apps: [{
      name: 'RetoReporteria-Portal',
      script: 'C:\\Program Files\\nodejs\\node_modules\\npm\\bin\\npm-cli.js',
      args: 'run dev',
      instances: '5',       // Usa 'max' para usar todos los núcleos disponibles
      exec_mode: 'cluster',   // Indica a PM2 ejecutar la aplicación en modo clúster
      interpreter: 'node',    // Especificamos el intérprete como Node.js
    }],
  };