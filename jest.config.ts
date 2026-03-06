import type { Config } from 'jest';

const config: Config = {
    preset: 'ts-jest',
    testEnvironment: 'node',
    testMatch: ['**/integration/specs/**/*.spec.ts'],
    globals: {
        'ts-jest': {
            tsconfig: 'tsconfig.spec.json',
        },
    },
    reporters: [
        'default',
        [
            'jest-junit',
            {
                outputDirectory: 'reports/api',
                outputName: 'api-results.xml',
                classNameTemplate: '{classname}',
                titleTemplate: '{title}',
                ancestorSeparator: ' › ',
                usePathForSuiteName: 'true',
            },
        ],
    ],
    testTimeout: 30000,
    verbose: true,
};

export default config;
