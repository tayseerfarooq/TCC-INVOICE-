// PM2 ecosystem config for production
module.exports = {
    apps: [{
        name: 'checklistco-api',
        script: './dist/index.js',
        instances: 2,
        exec_mode: 'cluster',
        env: {
            NODE_ENV: 'production',
            PORT: 3000
        },
        max_memory_restart: '500M',
        log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
    }]
};
