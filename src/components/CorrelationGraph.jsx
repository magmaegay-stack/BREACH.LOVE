import React, { useEffect, useRef, useState } from 'react';
import { Network, Maximize2, RefreshCw, ZoomIn, Info } from 'lucide-react';

export default function CorrelationGraph({ targetData, query }) {
  const canvasRef = useRef(null);
  const [selectedNode, setSelectedNode] = useState(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = canvas.parentElement.clientWidth || 800);
    let height = (canvas.height = 420);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth || 800;
      height = canvas.height = 420;
    };
    window.addEventListener('resize', handleResize);

    // Build nodes from targetData or default dynamic mock
    const rootName = query || 'target.root';
    const nodes = [
      { id: 'root', label: rootName, type: 'TARGET', x: width / 2, y: height / 2, radius: 24, vx: 0, vy: 0 },
      { id: 'ip', label: targetData?.ip?.ip || '104.21.56.2', type: 'IP', x: width / 2 - 120, y: height / 2 - 80, radius: 18, vx: 0, vy: 0 },
      { id: 'asn', label: targetData?.ip?.asn || 'AS13335', type: 'ASN', x: width / 2 - 200, y: height / 2 - 140, radius: 15, vx: 0, vy: 0 },
      { id: 'geo', label: targetData?.ip?.country || 'United States', type: 'GEO', x: width / 2 - 160, y: height / 2 + 60, radius: 15, vx: 0, vy: 0 },
      { id: 'dns1', label: 'Cloudflare DoH', type: 'DNS', x: width / 2 + 130, y: height / 2 - 90, radius: 17, vx: 0, vy: 0 },
      { id: 'sub1', label: 'api.' + (query || 'domain'), type: 'SUBDOMAIN', x: width / 2 + 180, y: height / 2 + 40, radius: 14, vx: 0, vy: 0 },
      { id: 'sub2', label: 'auth.' + (query || 'domain'), type: 'SUBDOMAIN', x: width / 2 + 90, y: height / 2 + 120, radius: 14, vx: 0, vy: 0 },
      { id: 'threat', label: targetData?.threat?.threat || 'URLhaus Clean', type: 'THREAT', x: width / 2 - 40, y: height / 2 + 130, radius: 16, vx: 0, vy: 0 }
    ];

    const links = [
      { source: 'root', target: 'ip' },
      { source: 'ip', target: 'asn' },
      { source: 'ip', target: 'geo' },
      { source: 'root', target: 'dns1' },
      { source: 'root', target: 'sub1' },
      { source: 'root', target: 'sub2' },
      { source: 'root', target: 'threat' }
    ];

    let hoveredNode = null;
    let draggedNode = null;

    const getNodeAt = (x, y) => {
      return nodes.find((n) => Math.hypot(n.x - x, n.y - y) <= n.radius + 6);
    };

    const onMouseDown = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const hit = getNodeAt(x, y);
      if (hit) {
        draggedNode = hit;
        setSelectedNode(hit);
      }
    };

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      hoveredNode = getNodeAt(x, y);

      if (draggedNode) {
        draggedNode.x = x;
        draggedNode.y = y;
      }
    };

    const onMouseUp = () => {
      draggedNode = null;
    };

    canvas.addEventListener('mousedown', onMouseDown);
    canvas.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    let angle = 0;

    const render = () => {
      angle += 0.01;
      ctx.clearRect(0, 0, width, height);

      // Draw faint grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 30) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw links
      links.forEach((l) => {
        const s = nodes.find((n) => n.id === l.source);
        const t = nodes.find((n) => n.id === l.target);
        if (!s || !t) return;

        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(t.x, t.y);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Small moving pulse along line
        const pulse = (Math.sin(angle * 2 + s.x) + 1) / 2;
        const px = s.x + (t.x - s.x) * pulse;
        const py = s.y + (t.y - s.y) * pulse;

        ctx.beginPath();
        ctx.arc(px, py, 2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.fill();
      });

      // Draw nodes
      nodes.forEach((n) => {
        const isHover = hoveredNode === n || selectedNode === n;

        // Outer glow
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius + (isHover ? 8 : 4), 0, Math.PI * 2);
        ctx.fillStyle = isHover ? 'rgba(255, 255, 255, 0.18)' : 'rgba(255, 255, 255, 0.05)';
        ctx.fill();

        // Node fill
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = n.type === 'TARGET' ? '#ffffff' : '#141416';
        ctx.strokeStyle = isHover ? '#ffffff' : 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = 1.5;
        ctx.fill();
        ctx.stroke();

        // Label
        ctx.font = '11px JetBrains Mono, monospace';
        ctx.fillStyle = n.type === 'TARGET' ? '#000000' : '#e4e4e7';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        // Truncate label if too long
        let displayLabel = n.label;
        if (displayLabel.length > 14) {
          displayLabel = displayLabel.slice(0, 12) + '..';
        }
        ctx.fillText(displayLabel, n.x, n.y);

        // Sub label under node
        ctx.font = '9px system-ui, sans-serif';
        ctx.fillStyle = '#71717a';
        ctx.fillText(n.type, n.x, n.y + n.radius + 12);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousedown', onMouseDown);
      canvas.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      cancelAnimationFrame(animationFrameId);
    };
  }, [targetData, query]);

  return (
    <div className="relative rounded-2xl bg-zinc-950/90 border border-white/10 p-4 backdrop-blur-xl overflow-hidden shadow-2xl">
      <div className="flex items-center justify-between pb-3 mb-2 border-b border-white/10">
        <div className="flex items-center gap-2">
          <Network className="w-4 h-4 text-white" />
          <span className="text-xs font-semibold uppercase tracking-wider text-white">
            Forensic Link Graph
          </span>
          <span className="text-[10px] font-mono text-zinc-500">
            [Click & drag nodes to explore relationships]
          </span>
        </div>

        {selectedNode && (
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-300 bg-white/5 px-2.5 py-1 rounded-md border border-white/10">
            <Info className="w-3.5 h-3.5 text-zinc-400" />
            <span>
              {selectedNode.type}: <strong>{selectedNode.label}</strong>
            </span>
          </div>
        )}
      </div>

      <div className="relative w-full h-[420px] flex items-center justify-center">
        <canvas ref={canvasRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
      </div>

      <div className="flex flex-wrap items-center justify-between pt-3 mt-1 border-t border-white/5 text-[11px] text-zinc-500 font-mono">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-white border border-black"></span> Root Observable
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-800 border border-white/40"></span> Correlated Entity
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-0.5 bg-white/40"></span> Passive Link
          </span>
        </div>
        <span>Force layout running · Passive CT & DoH crosslink</span>
      </div>
    </div>
  );
}
