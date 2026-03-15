import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { CurriculumNode, EGYPTIAN_CURRICULUM_GRAPH } from '../types';

export const CurriculumGraph: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = svgRef.current.clientWidth;
    const height = 400;

    const svg = d3.select(svgRef.current)
      .attr('viewBox', [0, 0, width, height]);

    svg.selectAll('*').remove();

    const nodes = EGYPTIAN_CURRICULUM_GRAPH.map(d => ({ ...d }));
    const links: any[] = [];
    
    EGYPTIAN_CURRICULUM_GRAPH.forEach(node => {
      node.connections.forEach(targetId => {
        links.push({ source: node.id, target: targetId });
      });
    });

    const simulation = d3.forceSimulation(nodes as any)
      .force('link', d3.forceLink(links).id((d: any) => d.id).distance(100))
      .force('charge', d3.forceManyBody().strength(-300))
      .force('center', d3.forceCenter(width / 2, height / 2));

    const link = svg.append('g')
      .attr('stroke', '#141414')
      .attr('stroke-opacity', 0.2)
      .selectAll('line')
      .data(links)
      .join('line');

    const node = svg.append('g')
      .selectAll('g')
      .data(nodes)
      .join('g')
      .call(d3.drag<any, any>()
        .on('start', dragstarted)
        .on('drag', dragged)
        .on('end', dragended) as any);

    node.append('circle')
      .attr('r', (d: any) => d.type === 'subject' ? 12 : d.type === 'topic' ? 8 : 5)
      .attr('fill', (d: any) => d.type === 'subject' ? '#141414' : d.type === 'topic' ? '#4a4a4a' : '#9e9e9e');

    node.append('text')
      .text((d: any) => d.label)
      .attr('x', 15)
      .attr('y', 5)
      .style('font-family', 'Inter, sans-serif')
      .style('font-size', '10px')
      .style('fill', '#141414');

    simulation.on('tick', () => {
      link
        .attr('x1', (d: any) => d.source.x)
        .attr('y1', (d: any) => d.source.y)
        .attr('x2', (d: any) => d.target.x)
        .attr('y2', (d: any) => d.target.y);

      node
        .attr('transform', (d: any) => `translate(${d.x},${d.y})`);
    });

    function dragstarted(event: any) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      event.subject.fx = event.subject.x;
      event.subject.fy = event.subject.y;
    }

    function dragged(event: any) {
      event.subject.fx = event.x;
      event.subject.fy = event.y;
    }

    function dragended(event: any) {
      if (!event.active) simulation.alphaTarget(0);
      event.subject.fx = null;
      event.subject.fy = null;
    }

    return () => simulation.stop();
  }, []);

  return (
    <div className="w-full h-[400px] bg-white rounded-xl border border-[#141414]/10 overflow-hidden relative">
      <div className="absolute top-4 left-4 z-10">
        <h3 className="text-xs font-mono uppercase tracking-widest opacity-50">Curriculum Map (Graph RAG)</h3>
      </div>
      <svg ref={svgRef} className="w-full h-full" />
    </div>
  );
};
