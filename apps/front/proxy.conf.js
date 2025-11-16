const PROXY_CONFIG = [
    {
        context: ['/raceapi'],
        target: 'http://localhost:8500',
        secure: false,
        logLevel: 'debug'
    }
];

module.exports = PROXY_CONFIG;