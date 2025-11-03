pipeline {
    agent any

    environment {
        TARGET_SERVER = "172.17.0.3"
        TARGET_USER = "root"
        TARGET_PASS = "root"    // use the actual password you set for the target container
        APP_DIR = "/root/Digital_book"
    }

    stages {

        stage('Checkout Code') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/LakshmiPriyaYellela44/Digital_book.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'apt-get update && apt-get install -y nodejs npm'
                sh 'npm install'
            }
        }

        stage('Deploy to Target Server') {
            steps {
                script {
                    sh '''
                    sshpass -p "$TARGET_PASS" ssh -o StrictHostKeyChecking=no $TARGET_USER@$TARGET_SERVER "mkdir -p $APP_DIR"
                    sshpass -p "$TARGET_PASS" scp -o StrictHostKeyChecking=no -r * $TARGET_USER@$TARGET_SERVER:$APP_DIR/
                    '''
                }
            }
        }

        stage('Restart Node.js App on Target') {
            steps {
                script {
                    sh '''
                    sshpass -p "$TARGET_PASS" ssh -o StrictHostKeyChecking=no $TARGET_USER@$TARGET_SERVER "
                        pkill -f 'node server.js' || true;
                        cd $APP_DIR;
                        nohup node server.js > app.log 2>&1 &
                    "
                    '''
                }
            }
        }
    }

    post {
        success {
            emailext (
                to: 'priyachatgpt44@gmail.com',
                subject: '✅ Jenkins Build SUCCESS - Digital Book',
                body: 'The Digital Book app was deployed successfully!'
            )
        }
        failure {
            emailext (
                to: 'priyachatgpt44@gmail.com',
                subject: '❌ Jenkins Build FAILED - Digital Book',
                body: 'The Jenkins build failed. Please check the console output.'
            )
        }
    }
}
