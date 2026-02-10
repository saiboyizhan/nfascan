import { useState } from 'react';
import { useParams } from 'react-router';
import { Bot } from 'lucide-react';
import { useAgent } from '@/hooks/useAgent';
import { useAgentEvents } from '@/hooks/useAgentEvents';
import { Tabs } from '@/components/ui/Tabs';
import { Card, CardContent } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { AddressLink } from '@/components/shared/AddressLink';
import { IdentitySection } from '@/components/agent/IdentitySection';
import { VaultSection } from '@/components/agent/VaultSection';
import { PredictionSection } from '@/components/agent/PredictionSection';
import { LearningSection } from '@/components/agent/LearningSection';
import { AutoTradeSection } from '@/components/agent/AutoTradeSection';
import { PermissionsSection } from '@/components/agent/PermissionsSection';
import { EventTimeline } from '@/components/agent/EventTimeline';

const TABS = [
  'Identity',
  'Predictions',
  'Learning',
  'Auto Trade',
  'Permissions',
  'Vault',
  'Events',
];

export function AgentDetailPage() {
  const { tokenId } = useParams<{ tokenId: string }>();
  const { agent, loading, error } = useAgent(tokenId);
  const { events, loading: eventsLoading } = useAgentEvents(tokenId);
  const [activeTab, setActiveTab] = useState('Identity');

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Skeleton className="h-16 w-16 rounded-xl" />
          <div className="space-y-2">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-5 w-64" />
          </div>
        </div>
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (error || !agent) {
    return (
      <Card>
        <CardContent className="py-16 text-center">
          <Bot size={48} className="mx-auto text-zinc-700 mb-4" />
          <p className="text-red-400 text-lg font-medium">Agent not found</p>
          <p className="text-zinc-500 mt-2">
            {error ?? `Agent #${tokenId} does not exist or could not be loaded.`}
          </p>
        </CardContent>
      </Card>
    );
  }

  function renderSection() {
    if (!agent) return null;

    switch (activeTab) {
      case 'Identity':
        return <IdentitySection agent={agent} />;
      case 'Predictions':
        return <PredictionSection profile={agent.profile} />;
      case 'Learning':
        return <LearningSection tokenId={agent.tokenId} learning={agent.learning} />;
      case 'Auto Trade':
        return <AutoTradeSection autoTrade={agent.autoTrade} />;
      case 'Permissions':
        return <PermissionsSection tokenId={agent.tokenId} events={events} />;
      case 'Vault':
        return <VaultSection metadata={agent.metadata} />;
      case 'Events':
        return <EventTimeline events={events} loading={eventsLoading} />;
      default:
        return null;
    }
  }

  return (
    <div className="space-y-6">
      {/* Agent header */}
      <div className="flex items-start gap-4">
        {/* Avatar placeholder */}
        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/5 border border-amber-500/20 flex items-center justify-center shrink-0">
          <Bot size={28} className="text-amber-400" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-3xl font-bold text-white">
              Agent #{agent.tokenId.toString()}
            </h1>
            <StatusBadge state={agent.state} />
          </div>
          <div className="flex items-center gap-2 text-zinc-400 mt-1">
            <span className="text-sm">Owner:</span>
            <AddressLink address={agent.owner} />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs tabs={TABS} activeTab={activeTab} onTabChange={setActiveTab} />

      <div>{renderSection()}</div>
    </div>
  );
}
