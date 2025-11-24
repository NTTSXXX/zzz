import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Partner } from '../types';

interface NetworkViewProps {
  partners: Partner[];
}

interface Node extends d3.SimulationNodeDatum {
  id: string;
  name: string;
  color: string;
  radius: number;
  img?: string;
  tier?: string;
  fx?: number | null;
  fy?: number | null;
}

interface Link extends d3.SimulationLinkDatum<Node> {
  value: number;
  source: string | number | Node;
  target: string | number | Node;
}

const NetworkView: React.FC<NetworkViewProps> = ({ partners }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!svgRef.current || !wrapperRef.current) return;

    const width = wrapperRef.current.clientWidth;
    const height = 600;

    // 1. Prepare Data
    // Center node is now Red
    const centerNode: Node = { id: 'root', name: 'NEXUS', color: '#dc2626', radius: 40, fx: width / 2, fy: height / 2 };
    
    const partnerNodes: Node[] = partners.map(p => ({
      id: p.id,
      name: p.name,
      color: '#525252', // Neutral grey for partners initially
      radius: 15,
      img: p.logo,
      tier: p.tier
    }));

    const nodes: Node[] = [centerNode, ...partnerNodes];

    const links: Link[] = partners.map(p => ({
      source: 'root',
      target: p.id,
      value: 1
    }));

    // 2. Setup Simulation
    const simulation = d3.forceSimulation(nodes)
      .force("link", d3.forceLink(links).id((d: any) => d.id).distance(180))
      .force("charge", d3.forceManyBody().strength(-300))
      .force("collide", d3.forceCollide().radius(40))
      .force("center", d3.forceCenter(width / 2, height / 2));

    // 3. Clear previous svg content
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    // 4. Draw Links
    const link = svg.append("g")
      .attr("stroke", "#333333") // Darker links
      .attr("stroke-opacity", 0.4)
      .selectAll("line")
      .data(links)
      .join("line")
      .attr("stroke-width", 1);

    const nodeGroup = svg.append("g")
      .selectAll("g")
      .data(nodes)
      .join("g")
      .call(d3.drag<SVGGElement, Node>()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended) as any);

    // Glow for center node
    nodeGroup.filter(d => d.id === 'root').append("circle")
        .attr("r", 60)
        .attr("fill", "#dc2626")
        .attr("opacity", 0.15)
        .attr("class", "pulse-circle");

    // Main Circle
    nodeGroup.append("circle")
      .attr("r", d => d.radius)
      .attr("fill", "#0a0a0a")
      .attr("stroke", d => d.id === 'root' ? '#dc2626' : '#404040')
      .attr("stroke-width", d => d.id === 'root' ? 2 : 1)
      .transition().duration(1000)
      .attr("stroke", d => d.id === 'root' ? '#ef4444' : '#525252');

    // Images
    nodeGroup.append("image")
        .attr("xlink:href", d => d.img || '')
        .attr("x", -10)
        .attr("y", -10)
        .attr("width", 20)
        .attr("height", 20)
        .attr("clip-path", "circle(10px at center)")
        .attr("opacity", d => d.id === 'root' ? 0 : 0.8); // Hide image for root if we want just text

    // Labels
    nodeGroup.append("text")
      .text(d => d.name)
      .attr("x", 0)
      .attr("y", d => d.radius + 15)
      .attr("text-anchor", "middle")
      .attr("fill", d => d.id === 'root' ? "#fff" : "#737373")
      .style("font-size", d => d.id === 'root' ? "12px" : "10px")
      .style("font-family", "sans-serif")
      .style("font-weight", d => d.id === 'root' ? "bold" : "normal")
      .style("letter-spacing", "1px");

    simulation.on("tick", () => {
      link
        .attr("x1", (d: any) => d.source.x)
        .attr("y1", (d: any) => d.source.y)
        .attr("x2", (d: any) => d.target.x)
        .attr("y2", (d: any) => d.target.y);

      nodeGroup
        .attr("transform", d => `translate(${d.x},${d.y})`);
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

    return () => {
      simulation.stop();
    };
  }, [partners]);

  return (
    <div ref={wrapperRef} className="w-full h-[600px] bg-[#080808] border border-white/5 rounded-3xl overflow-hidden relative">
      <div className="absolute top-6 left-6 z-10">
         <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <h3 className="text-neutral-500 text-xs uppercase tracking-widest font-mono">Network Topology</h3>
         </div>
      </div>
      <svg ref={svgRef} width="100%" height="100%" className="cursor-move" />
      {/* Vignette */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(transparent_40%,#050505_100%)]" />
    </div>
  );
};

export default NetworkView;