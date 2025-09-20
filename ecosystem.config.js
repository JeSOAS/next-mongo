module.exports = {
  apps: [
    {
      name: "next-mongo",
      cwd: "/home/codes/next-mongo",
      script: "pnpm",
      args: "start",
      env: {
        NODE_ENV: "production",
        PORT: "3000"
      },
      error_file: "/home/codes/next-mongo/pm2-error.log",
      out_file: "/home/codes/next-mongo/pm2-out.log",
      log_date_format: "YYYY-MM-DD HH:mm:ss"
    }
  ]
}
