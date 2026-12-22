import test from 'node:test'
import assert from 'node:assert/strict'
import { architectureProjects, implementationStatuses } from '../src/data/architectureProjects.js'
import { clampZoom, connectionPath, fitView, layoutGraph, MAX_ZOOM, MIN_ZOOM, NODE_HEIGHT, NODE_WIDTH, zoomAt } from '../src/components/architecture/geometry.js'

test('each project has complete evidence and valid directional connections', () => {
  const projectIds = new Set(architectureProjects.map(project => project.id))
  assert.equal(projectIds.size, 4)
  for (const project of architectureProjects) {
    const ids = new Set(project.nodes.map(node => node.id))
    assert.equal(ids.size, project.nodes.length)
    for (const node of project.nodes) {
      assert.ok(project.groups.some(group => group.id === node.group))
      assert.ok(implementationStatuses[node.status])
      for (const field of ['purpose', 'inputs', 'outputs', 'why', 'failures']) assert.ok(node[field], `${project.id}:${node.id}:${field}`)
      assert.ok(node.evidence.url || node.evidence.path)
      if (node.drilldown) assert.ok(projectIds.has(node.drilldown))
    }
    for (const edge of project.edges) {
      assert.ok(ids.has(edge.from) && ids.has(edge.to), `${project.id}: dangling connection`)
      assert.ok(implementationStatuses[edge.status])
      // A provisional endpoint cannot accidentally have a solid documented connection.
      if (edge.status === 'documented') {
        assert.equal(project.nodes.find(node => node.id === edge.from).status, 'documented')
        assert.equal(project.nodes.find(node => node.id === edge.to).status, 'documented')
      }
    }
    assert.ok(project.walkthrough.every(id => ids.has(id)))
  }
})

test('collapsed and optional layers preserve valid connections without duplicates', () => {
  for (const project of architectureProjects) {
    for (const expanded of [[], project.groups.map(group => group.id), [project.groups[0].id]]) {
      for (const advanced of [false, true]) {
        const graph = layoutGraph(project, expanded, advanced)
        const ids = new Set(graph.nodes.map(node => node.id))
        assert.equal(new Set(graph.edges.map(edge => edge.id)).size, graph.edges.length)
        for (const node of graph.nodes) {
          assert.ok(node.x >= 0 && node.y >= 0)
          assert.ok(node.x + NODE_WIDTH <= graph.width && node.y + NODE_HEIGHT <= graph.height)
        }
        for (const edge of graph.edges) {
          assert.ok(ids.has(edge.fromNode.id) && ids.has(edge.toNode.id))
          assert.notEqual(edge.fromNode.id, edge.toNode.id)
          assert.ok(!/NaN|undefined/.test(connectionPath(edge.fromNode, edge.toNode).d))
        }
        if (!advanced) assert.ok(graph.groups.every(group => !group.advanced))
      }
    }
  }
})

test('fit-to-screen contains complete diagrams on phone, tablet and desktop', () => {
  for (const project of architectureProjects) {
    const graph = layoutGraph(project, project.groups.map(group => group.id), true)
    for (const [width, height] of [[340, 430], [720, 520], [1030, 600]]) {
      const view = fitView(width, height, graph.width, graph.height)
      assert.ok(view.x >= 0 && view.y >= 0)
      assert.ok(graph.width * view.scale <= width)
      assert.ok(graph.height * view.scale <= height)
    }
  }
})

test('zoom preserves the point under the cursor and respects limits', () => {
  const current = { x: -120, y: 45, scale: 0.7 }
  const point = { x: 300, y: 190 }
  for (const factor of [0.001, 0.8, 1.2, 100]) {
    const next = zoomAt(current, factor, point)
    assert.ok(next.scale >= MIN_ZOOM && next.scale <= MAX_ZOOM)
    assert.ok(Math.abs((point.x - current.x) / current.scale - (point.x - next.x) / next.scale) < 0.00001)
    assert.ok(Math.abs((point.y - current.y) / current.scale - (point.y - next.y) / next.scale) < 0.00001)
  }
  assert.equal(clampZoom(-1), MIN_ZOOM)
  assert.equal(clampZoom(20), MAX_ZOOM)
})

test('repository links and roadmap states do not imply unavailable source verification', () => {
  const gateway = architectureProjects.find(project => project.id === 'llm-gateway')
  assert.equal(gateway.repo, 'https://github.com/Tushar01yadav/LLM-Gateway')
  for (const id of ['auth', 'cache', 'jobs']) assert.equal(gateway.nodes.find(node => node.id === id).status, 'progress')
  assert.equal(gateway.nodes.find(node => node.id === 'tracing').status, 'planned')
  for (const project of architectureProjects.filter(project => project.id !== 'llm-gateway')) assert.equal(project.repo, null)
})
