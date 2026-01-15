import React from 'react'

const FolderStructure = () => {
  return (
    <>
    <div>FolderStructure</div>
    app/
├─ page.tsx                # Index / showcase page
├─ components/
│  ├─ client/
│  │  ├─ Counter.client.tsx
│  │  ├─ Visitors.client.tsx
│  │
│  ├─ server/
│  │  ├─ Visitors.server.tsx
│  │
│  └─ ui/
│     └─ Button.tsx
│
├─ api/
│  └─ visitors/
│     └─ route.ts
│
└─ notes/
   └─ react-vs-next.md

    </>
  )
}

export default FolderStructure