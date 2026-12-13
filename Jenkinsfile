
pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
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
                echo 'Installing application dependencies...'
                bat 'npm ci'

                echo 'Building Docker image...'
                bat 'docker build -t jenkins-demo-app .'
            }
        }

        stage('Test') {
            steps {
                echo 'Running application tests...'
                bat 'npm test'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Removing previous container if present...'

                script {
                    bat(
                        returnStatus: true,
                        script: 'docker rm -f jenkins-demo-container'
                    )
                }

                echo 'Deploying application using Docker...'

                bat 'docker run -d --name jenkins-demo-container -p 3000:3000 jenkins-demo-app'
            }
        }
    }

    post {
        success {
            echo 'CI/CD Pipeline completed successfully!'
        }

        failure {
            echo 'CI/CD Pipeline failed. Check the console output.'
        }
    }
}
