pipeline {
    agent any

    options {
        skipDefaultCheckout()
        disableConcurrentBuilds()
    }

    triggers {
        pollSCM('H/2 * * * *')
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build') {
            steps {
                bat 'node build.mjs'
            }
        }

        stage('Test') {
            steps {
                bat 'node test.mjs'
            }
        }

        stage('Deploy') {
            steps {
                bat '''
                    @echo off
                    if not exist "%LOCALAPPDATA%\\devops-cicd-site" mkdir "%LOCALAPPDATA%\\devops-cicd-site"
                    copy /Y "dist\\index.html" "%LOCALAPPDATA%\\devops-cicd-site\\index.html"
                '''
            }
        }
    }
}
