import Fastify from 'fastify';
import cors from '@fastify/cors';
import Redis from '@fastify/redis';

const fastify = Fastify({
  logger: true,
});

await fastify.register(cors, {
  origin: true,
});

await fastify.register(Redis, {
  url: process.env.REDIS_URL || 'redis://localhost:6379',
});

const MOCK_COLLECTIONS = [
  {
    address: '7xKXtg2LxkJQ3BNj2JJP4JZSXQU4Y1CP9VEG7XK9JqT',
    name: 'DeGens',
    symbol: 'DEGEN',
    totalSupply: 10000,
    burialCount: 4500,
    threshold: 30,
    floorPrice: 12.5,
    floor24hChange: -5.2,
    status: 'active',
  },
  {
    address: '8YKgK3JZSXQU4Y1CP9VEG7XK9JqT2LxkJQ3BNj2',
    name: 'Solana Monkey Business',
    symbol: 'SMB',
    totalSupply: 500,
    burialCount: 160,
    threshold: 25,
    floorPrice: 45.2,
    floor24hChange: 8.2,
    status: 'active',
  },
];

// Get all collections
fastify.get('/api/v1/collections', async (request, reply) => {
  const { page = '1', limit = '20', search = '', status = 'all' } = request.query as {
    page?: string;
    limit?: string;
    search?: string;
    status?: string;
  };

  let collections = [...MOCK_COLLECTIONS];

  if (search) {
    collections = collections.filter(
      (c) =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.symbol.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (status !== 'all') {
    collections = collections.filter((c) => c.status === status);
  }

  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);
  const start = (pageNum - 1) * limitNum;
  const paginated = collections.slice(start, start + limitNum);

  return {
    success: true,
    data: {
      collections: paginated,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total: collections.length,
        pages: Math.ceil(collections.length / limitNum),
      },
    },
  };
});

// Get collection by address
fastify.get('/api/v1/collections/:address', async (request, reply) => {
  const { address } = request.params as { address: string };

  const collection = MOCK_COLLECTIONS.find((c) => c.address === address);

  if (!collection) {
    return reply.status(404).send({
      success: false,
      error: {
        code: 'NOT_FOUND',
        message: 'Collection not found',
      },
    });
  }

  const burialPercent = (collection.burialCount / collection.totalSupply) * 100;
  const thresholdCount = Math.ceil(collection.totalSupply * collection.threshold / 100);

  return {
    success: true,
    data: {
      ...collection,
      burialPercent,
      thresholdRemaining: thresholdCount - collection.burialCount,
      params: {
        threshold_bps: collection.threshold * 100,
        burn_ratio_bps: 5000,
        resurrection_fee_bps: 1000,
        duration_days: 30,
      },
      stats: {
        total_burials: collection.burialCount,
        total_unburials: 0,
        avg_burial_price: collection.floorPrice * 0.9,
        supply_crunches: 0,
      },
      created_at: '2026-02-15T00:00:00Z',
      triggered_at: null,
    },
  };
});

// Get global stats
fastify.get('/api/v1/stats', async (request, reply) => {
  return {
    success: true,
    data: {
      total_collections: MOCK_COLLECTIONS.length,
      active_collections: MOCK_COLLECTIONS.filter((c) => c.status === 'active').length,
      triggered_collections: MOCK_COLLECTIONS.filter((c) => c.status === 'triggered').length,
      total_nfts_buried: MOCK_COLLECTIONS.reduce((acc, c) => acc + c.burialCount, 0),
      total_nfts_burned: 0,
      total_value_locked: 50000,
      total_volume_24h: 5000,
      leaderboard: MOCK_COLLECTIONS.map((c, i) => ({
        rank: i + 1,
        address: c.address,
        name: c.name,
        burial_percent: Math.round((c.burialCount / c.totalSupply) * 100),
        floor_7d_change: c.floor24hChange * 2,
      })),
    },
  };
});

// Get leaderboard
fastify.get('/api/v1/leaderboard', async (request, reply) => {
  const sorted = [...MOCK_COLLECTIONS].sort(
    (a, b) => b.burialCount / b.totalSupply - a.burialCount / a.totalSupply
  );

  return {
    success: true,
    data: {
      rankings: sorted.map((c, i) => ({
        rank: i + 1,
        collection: {
          address: c.address,
          name: c.name,
          symbol: c.symbol,
        },
        burial_percent: Math.round((c.burialCount / c.totalSupply) * 100),
        floor_price: c.floorPrice,
        floor_7d_change: c.floor24hChange * 2,
        volume_24h: 150,
      })),
    },
  };
});

// Health check
fastify.get('/health', async () => {
  return { status: 'ok', timestamp: new Date().toISOString() };
});

const start = async () => {
  try {
    const port = parseInt(process.env.PORT || '3001');
    await fastify.listen({ port, host: '0.0.0.0' });
    console.log(`Server running on port ${port}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
