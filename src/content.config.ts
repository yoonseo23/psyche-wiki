import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 안내 글의 분류. 새 분류가 필요하면 여기에 추가한다.
const categories = ['시기별 안내', '문의처', '과 소개'] as const;

const guides = defineCollection({
	// 이름이 _로 시작하는 파일(_template.md 등)은 사이트에 포함하지 않는다.
	loader: glob({ base: './src/content/guides', pattern: '**/[^_]*.md' }),
	// 필수 항목이 빠지거나 항목 이름에 오타가 있으면 빌드가 실패한다.
	schema: z.strictObject({
		title: z.string('title(제목)을 적어 주세요.').trim().min(1, 'title(제목)을 적어 주세요.'),
		description: z
			.string('description(한 줄 요약)을 적어 주세요.')
			.trim()
			.min(1, 'description(한 줄 요약)을 적어 주세요.'),
		category: z.enum(categories, `category(분류)는 ${categories.join(' / ')} 중 하나여야 합니다.`),
		sources: z
			.array(
				z.strictObject({
					name: z.string('출처의 name(이름)을 적어 주세요.').trim().min(1, '출처의 name(이름)을 적어 주세요.'),
					// 직접 문의해서 확인한 정보처럼 링크가 없는 출처도 있다.
					url: z.url({ protocol: /^https?$/, error: 'url은 https://로 시작하는 전체 주소로 적어 주세요.' }).optional(),
				}),
				'sources(출처)를 적어 주세요.',
			)
			.min(1, 'sources(출처)를 하나 이상 적어 주세요.'),
		// z.coerce.date()는 빈 값을 1970-01-01로 바꾸므로 쓰지 않는다.
		checkedAt: z.date('checkedAt(확인일)을 2027-01-02 형식으로, 따옴표 없이 적어 주세요.'),
		// 학번에 따라 내용이 다를 때만 적는다. 예: 27학번
		appliesTo: z.string().trim().min(1).optional(),
	}),
});

export const collections = { guides };
