# Finance and Budget Application

Cette application est composée d'un frontend en React/Vite et d'un backend en .NET Core 8.

## Prérequis

- [Node.js](https://nodejs.org/) (pour le frontend)
- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0) (pour le backend)

## Commandes pour lancer l'application

Pour faire fonctionner l'application, vous devez lancer les deux parties (Frontend et Backend) séparément dans deux terminaux différents.

### 1. Lancer le Backend (.NET)

Ouvrez un terminal, allez dans le dossier `backend` et lancez l'API Web :

```bash
cd backend/FinanceBudget.WebApi
dotnet run
```
*Le backend sera généralement accessible sur `http://localhost:5000` ou `https://localhost:5001` (ou selon la configuration de votre `launchSettings.json`).*

Alternative pour le mode développement avec rechargement à chaud (Hot Reload) :
```bash
cd backend/FinanceBudget.WebApi
dotnet watch run
```

### 2. Lancer le Frontend (React + Vite)

Ouvrez un second terminal, allez dans le dossier `frontend`, installez les dépendances et lancez le serveur de développement :

```bash
cd frontend
npm install   # À faire au moins une fois pour installer les dépendances
npm run dev
```
*Le frontend sera disponible à l'adresse indiquée dans la console (généralement `http://localhost:5173`).*
