import DailyPrompt from '@/components/daily-prompt';
import DrawingCanvas from '@/components/drawing-canvas';
import Leaderboard from '@/components/leaderboard';
import StakingPanel from '@/components/staking-panel';
import BettingPanel from '@/components/betting-panel';
import PrizePoolDisplay from '@/components/prize-pool-display';

export default function CompetitionPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <section>
        <h2 className="text-2xl font-bold mb-2">Today's Creative Prompt</h2>
        <DailyPrompt />
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-2">Your Artwork</h2>
        <DrawingCanvas />
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h2 className="text-xl font-semibold mb-2">Confidence Staking</h2>
          <StakingPanel />
        </div>
        <div>
          <h2 className="text-xl font-semibold mb-2">Prediction Betting</h2>
          <BettingPanel />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-2">Prize Pool</h2>
        <PrizePoolDisplay />
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-2">Leaderboard</h2>
        <Leaderboard />
      </section>
    </div>
  );
}

