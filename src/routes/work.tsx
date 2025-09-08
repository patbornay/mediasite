import { createRoute } from '@tanstack/react-router'

import type { RootRoute } from '@tanstack/react-router'

function Work() {


  return (
    <div>
      work page
    </div>
  )
}

export default (parentRoute: RootRoute) =>
  createRoute({
    path: '/work/',
    component: Work,
    getParentRoute: () => parentRoute,
  })
