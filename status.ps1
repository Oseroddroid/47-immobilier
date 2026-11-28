# Vérifie l'état du projet 47 — Annonces immobilières.
$port = 6047
$de = Test-NetConnection -ComputerName localhost -Port $port -InformationLevel Quiet -WarningAction SilentlyContinue
Write-Host ("API Annonces immobilières (port {0}) : {1}" -f $port, $(if ($de) {"EN LIGNE"} else {"ARRÊTÉE"}))
Write-Host ("Dépendances : {0}" -f $(if (Test-Path -LiteralPath (Join-Path $PSScriptRoot 'node_modules\express')) {"OK"} else {"MANQUANTES"}))
Write-Host ("Données : {0}" -f $(if (Test-Path -LiteralPath (Join-Path $PSScriptRoot 'data\items.json')) {"PRÉSENTES"} else {"À CRÉER"}))
