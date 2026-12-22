export const NODE_WIDTH = 224
export const NODE_HEIGHT = 112
export const COLUMN_WIDTH = 292
export const ROW_HEIGHT = 166
export const MIN_ZOOM = 0.2
export const MAX_ZOOM = 2

export function clampZoom(scale) {
  return Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, scale))
}

export function fitView(width, height, graphWidth, graphHeight) {
  const scale = clampZoom(Math.min((width - 40) / graphWidth, (height - 40) / graphHeight, 1))
  return { x: (width - graphWidth * scale) / 2, y: (height - graphHeight * scale) / 2, scale }
}

export function zoomAt(view, factor, point) {
  const scale = clampZoom(view.scale * factor)
  const ratio = scale / view.scale
  return { scale, x: point.x - (point.x - view.x) * ratio, y: point.y - (point.y - view.y) * ratio }
}

export function layoutGraph(project, expandedGroups, showAdvanced) {
  const groups = project.groups.filter(group => !group.advanced || showAdvanced)
  const rows = Math.max(3, ...project.nodes.filter(node => groups.some(group => group.id === node.group)).map(node => node.row + 1))
  const height = 92 + rows * ROW_HEIGHT
  const positionedGroups = groups.map((group, index) => ({ ...group, x: index * COLUMN_WIDTH + 20, y: 16, width: 268, height: height - 24 }))
  const nodes = project.nodes.filter(node => groups.some(group => group.id === node.group) && expandedGroups.includes(node.group)).map(node => ({
    ...node, x: groups.findIndex(group => group.id === node.group) * COLUMN_WIDTH + 42, y: 96 + node.row * ROW_HEIGHT,
  }))
  const collapsedNodes = positionedGroups.filter(group => !expandedGroups.includes(group.id)).map(group => ({
    id: `group-${group.id}`, title: group.title, subtitle: `${project.nodes.filter(node => node.group === group.id).length} components · expand layer`,
    type: 'group', group: group.id, x: group.x + 22, y: 96,
  }))
  const allNodes = [...nodes, ...collapsedNodes]
  const resolve = id => {
    const node = project.nodes.find(item => item.id === id)
    if (!node || !groups.some(group => group.id === node.group)) return null
    return allNodes.find(item => item.id === (expandedGroups.includes(node.group) ? id : `group-${node.group}`))
  }
  const seen = new Set()
  const edges = project.edges.flatMap(edge => {
    const from = resolve(edge.from)
    const to = resolve(edge.to)
    if (!from || !to || from.id === to.id) return []
    const key = `${from.id}:${to.id}`
    if (seen.has(key)) return []
    seen.add(key)
    return [{ ...edge, fromNode: from, toNode: to, id: key }]
  })
  return { groups: positionedGroups, nodes: allNodes, edges, width: groups.length * COLUMN_WIDTH + 16, height }
}

export function connectionPath(from, to) {
  if (from.group === to.group) {
    const down = to.y > from.y
    const x = from.x + NODE_WIDTH / 2
    const y1 = from.y + (down ? NODE_HEIGHT : 0)
    const y2 = to.y + (down ? 0 : NODE_HEIGHT)
    const middle = (y1 + y2) / 2
    return { d: `M ${x} ${y1} C ${x} ${middle}, ${x} ${middle}, ${x} ${y2}`, labelX: x + 9, labelY: middle }
  }
  const right = to.x > from.x
  const x1 = from.x + (right ? NODE_WIDTH : 0)
  const x2 = to.x + (right ? 0 : NODE_WIDTH)
  const y1 = from.y + NODE_HEIGHT / 2
  const y2 = to.y + NODE_HEIGHT / 2
  const middle = (x1 + x2) / 2
  return { d: `M ${x1} ${y1} C ${middle} ${y1}, ${middle} ${y2}, ${x2} ${y2}`, labelX: middle, labelY: (y1 + y2) / 2 - 8 }
}
