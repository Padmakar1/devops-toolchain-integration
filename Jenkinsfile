pipeline {
    agent any

    stages {
        stage('Build') {
            steps {
                echo 'Building the Docker images...'
                script {
                    sh 'docker-compose build'
                }
            }
        }
        stage('Test') {
            steps {
                echo 'Testing the application...'
                // Add your test commands here
            }
        }
        stage('Deploy') {
            steps {
                echo 'Deploying the application...'
                script {
                    sh 'docker-compose up -d'
                }
            }
        }
    }
    post {
        always {
            echo 'Stopping and removing the containers...'
            sh 'docker-compose down'
        }
    }
}
