# DevOps Toolchain Integration Guide

This guide provides detailed instructions on how to set up, run, and manage this project and its associated DevOps toolchain.

## 1. Project Overview

This project consists of a Node.js web application that is containerized using Docker and managed through a CI/CD pipeline with Jenkins.

-   **Application (`app/`):** A Node.js application using the Express framework and MongoDB for data storage.
-   **Docker (`Dockerfile`, `docker-compose.yml`):** Docker is used to create a consistent environment for the application and its database.
-   **Jenkins (`Jenkinsfile`):** Jenkins is used for automating the build, test, and deployment pipeline.

## 2. Prerequisites

Before you begin, ensure you have the following installed on your local machine:

-   [Node.js](https://nodejs.org/) (v14 or later recommended)
-   [Docker](https://www.docker.com/get-started)
-   [Docker Compose](https://docs.docker.com/compose/install/)
-   [Git](https://git-scm.com/)
-   An account with a Git provider (e.g., [GitHub](https://github.com/))

For the full toolchain experience, you will also need:

-   [Jenkins](https://www.jenkins.io/download/)
-   An account with a project management tool (e.g., [Jira](https://www.atlassian.com/software/jira))

## 3. Local Development Setup

These instructions will get you a copy of the project up and running on your local machine for development and testing.

### 3.1. Clone the Repository

```bash
git clone https://github.com/Padmakar1/devops-toolchain-integration.git
cd devops-toolchain-integration
```

### 3.2. Run Services with Docker Compose

The easiest way to get started is by using Docker Compose, which will handle the application and the MongoDB database.

1.  **Build the Docker image:**
    ```bash
    docker-compose build
    ```

2.  **Start the services:**
    ```bash
    docker-compose up -d
    ```
    This command starts the application and database containers in the background.

3.  **Access the application:**
    The application will be running and accessible at `http://localhost:3000`.

4.  **View logs (optional):**
    To see the logs from the running containers, use:
    ```bash
    docker-compose logs -f
    ```

5.  **Stop the services:**
    To stop and remove the containers, networks, and volumes, run:
    ```bash
    docker-compose down
    ```

### 3.3. Manual Local Setup (Without Docker)

If you prefer to run the application directly on your machine:

1.  **Install Dependencies:**
    Navigate to the application directory and install packages.
    ```bash
    cd app
    npm install
    ```

2.  **Start a MongoDB Instance:**
    You must have a MongoDB server running. You can install it locally or use a cloud service like MongoDB Atlas. Ensure your instance is running on the default port `27017` or update the connection string in the application code (`app/index.js` or a configuration file).

3.  **Run the Application:**
    From the `app` directory, run:
    ```bash
    npm start
    ```
    The application will be accessible at `http://localhost:3000`.

## 4. Jenkins CI/CD Pipeline

The `Jenkinsfile` defines the automated pipeline for this project.

### 4.1. Pipeline Explained

-   **Agent:** `agent any` means Jenkins can use any available agent to run the pipeline.
-   **Stages:**
    1.  **Build:** Builds the Docker images by running `docker-compose build`.
    2.  **Test:** A placeholder stage. In a real-world scenario, you would add commands to run your automated tests here (e.g., `docker-compose exec app npm test`).
    3.  **Deploy:** Deploys the application stack by running `docker-compose up -d`.
-   **Post-build Action:** The `post { always { ... } }` block ensures that `docker-compose down` is executed after every run, cleaning up the environment.

### 4.2. Setting up the Jenkins Job

1.  **Install Jenkins Plugins:** In your Jenkins instance, ensure you have the `Docker Pipeline` and `Git` plugins installed (`Manage Jenkins` > `Manage Plugins`).

2.  **Create a New Job:**
    -   On the Jenkins dashboard, click `New Item`.
    -   Enter a name for your pipeline (e.g., `devops-toolchain-pipeline`).
    -   Select `Pipeline` and click `OK`.

3.  **Configure the Pipeline:**
    -   Scroll down to the `Pipeline` section.
    -   For `Definition`, select `Pipeline script from SCM`.
    -   For `SCM`, select `Git`.
    -   In `Repository URL`, enter the URL of your Git repository: `https://github.com/Padmakar1/devops-toolchain-integration.git`.
    -   In `Branch Specifier`, ensure it is set to `*/main`.
    -   The `Script Path` should be `Jenkinsfile`, which is the default.

4.  **Save and Run:**
    -   Click `Save`.
    -   Click `Build Now` to run the pipeline for the first time.

## 5. Full Toolchain Integration (Jira & Git)

To get full traceability from issue tracking to code, you can integrate Jira with your Git repository.

1.  **Create a Jira Project:** Start by creating a project in Jira (e.g., a Kanban or Scrum project).

2.  **Connect Jira to GitHub/Bitbucket:**
    -   In your Jira project, go to `Project settings` > `Toolchain` (or `DevOps`).
    -   Follow the instructions to connect your GitHub or Bitbucket account and select your `devops-toolchain-integration` repository.

3.  **Smart Commits:**
    Once linked, you can use Jira issue keys in your commit messages, branch names, or pull requests to automatically link them to the Jira issue.

    -   **Branch Naming:** Create a new branch for a Jira issue `TICKET-123`:
      ```bash
      git checkout -b TICKET-123-add-login-feature
      ```

    -   **Commit Messages:** Reference the issue key in your commit message:
      ```bash
      git commit -m "TICKET-123: Implement user authentication endpoint"
      ```

This integration allows you to see development status (branches, commits, pull requests) directly within the Jira issue, providing seamless visibility for the entire team.