# DevOps Toolchain Integration

This project demonstrates a seamless toolchain for a sample to-do list application, integrating Jira, Bitbucket, Jenkins, and Docker.

## Project Structure

- `app/`: The sample to-do list application (Node.js, Express, HTML, CSS, JS).
- `Dockerfile`: The Dockerfile to containerize the application.
- `Jenkinsfile`: The Jenkins pipeline script.

## How to Run

1.  **Prerequisites:**
    -   Docker
    -   Jenkins
    -   Bitbucket account
    -   Jira account

2.  **Bitbucket Setup:**
    -   Create a new repository in your Bitbucket account.
    -   Push the code to your Bitbucket repository.

3.  **Jira Setup:**
    -   Create a new project in your Jira account.
    -   Integrate your Jira project with your Bitbucket repository.
        -   Go to your Jira project settings.
        -   Click on "Toolchain" or "DevOps".
        -   Add your Bitbucket repository.

4.  **Jenkins Setup:**
    -   Install the Docker Pipeline plugin in Jenkins.
    -   Create a new pipeline job in Jenkins.
    -   Configure the pipeline to use the `Jenkinsfile` from your Bitbucket repository.

5.  **Run the Pipeline:**
    -   Start the Jenkins pipeline.
    -   The pipeline will build the Docker image and run the container.

6.  **Access the Application:**
    -   Open your browser and go to `http://localhost:3000`.

## Toolchain Integration

-   **Jira:** Used to track the work (issues, features, bugs).
-   **Bitbucket:** Used to host the source code (Git repository).
-   **Jenkins:** Used to automate the build, test, and deployment process.
-   **Docker:** Used to containerize the application for consistent environments.
