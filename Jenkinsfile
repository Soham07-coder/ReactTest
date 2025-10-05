pipeline {
    agent any
    stages {
        stage('Checkout Code') {
            steps {
                // Replace 'YourUsername/YourReactRepo.git' with your actual repository URL
                git url: 'https://github.com/Soham07-coder/ReactTest.git', branch: 'main'
            }
        }
        
        stage('Install Dependencies') {
            steps {
                // Installs all dependencies, including 'selenium-webdriver', 'mocha', and 'chai'
                bat 'npm install'
            }
        }
        
        stage('Run Application & Tests') {
            steps {
                // 1. Start the React app in the background
                // 'start /B' runs the server without blocking the pipeline.
                bat 'start "react_server" /B cmd /c "npm start"'
                
                // 2. IMPORTANT: Wait for the React app to compile and start serving (approx. 15 seconds)
                // Using 'ping' is a reliable, non-interactive way to pause a Windows batch script.
                bat 'ping -n 15 127.0.0.1 > NUL' 
                
                // 3. Run the E2E tests using the defined npm script ('mocha test/e2e_test.js')
                // This step will launch the browser and execute the Selenium commands.
                bat 'npm run test:e2e'
            }
        }
    }
    
    // Cleanup: Kill all residual node processes to free the port (3000) for the next build.
    post {
        always {
            echo 'Attempting to kill residual node processes...'
            // Kill the 'node' process used by 'npm start'
            bat 'taskkill /F /IM node.exe'
        }
        failure {
            echo 'Tests failed, review console output and ensure ChromeDriver is accessible.'
        }
    }
}