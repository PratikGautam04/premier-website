module.exports = {
  apps: [
    {
      name: "PREMIER",
      script: "node_modules/.bin/next",
      args: "start",
      cwd: "/home/actifyuser/NODE-APPS/premier",
      instances: "1",
      exec_mode: "fork",
      watch: false,
      max_memory_restart: "500M",
      env: {
        NODE_ENV: "production",
        PORT: 3012,
      },
      error_file: "/var/log/pm2/PREMIER-error.log",
      out_file: "/var/log/pm2/PREMIER-out.log",
      log_date_format: "YYYY-MM-DD HH:mm:ss",
    },
  ],
};
