// Šablona jen ukazuje jména. Nic se z ní na Azure nespouští.
param location string = 'westeurope'
param appName string = 'todo-api'

resource group 'Microsoft.Resources/resourceGroups@2022-09-01' existing = {
  name: 'rg-todo-lab'
}

output region string = location
output app string = appName
