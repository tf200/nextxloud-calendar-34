/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */
import { getFirstDay, getLanguage, getLocale } from '@nextcloud/l10n'
import moment from '@nextcloud/moment'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import loadMomentLocalization from '../../../../src/utils/moment.js'

vi.mock('@nextcloud/l10n')

describe('utils/moment test suite', () => {
	beforeEach(() => {
		vi.clearAllMocks()
		getFirstDay.mockReturnValue(1)
	})

	it('should abbreviate Dutch weekdays without a trailing dot', async () => {
		getLocale.mockReturnValue('nl')
		getLanguage.mockReturnValue('nl')

		const locale = await loadMomentLocalization()

		expect(locale).toEqual('nl')
		expect(moment('2026-12-07').locale(locale).format('ddd')).toEqual('ma')
		expect(moment('2026-12-07').locale(locale).format('dddd')).toEqual('maandag')
	})

	it('should abbreviate Dutch weekdays without a trailing dot when the locale differs from the language', async () => {
		getLocale.mockReturnValue('de_DE')
		getLanguage.mockReturnValue('nl')

		const locale = await loadMomentLocalization()

		expect(locale).toEqual('nextcloud-calendar-fake-locale-de-nl')
		expect(moment('2026-12-07').locale(locale).format('ddd')).toEqual('ma')
	})

	it('should keep the abbreviation dot of other languages', async () => {
		getLocale.mockReturnValue('de')
		getLanguage.mockReturnValue('de')

		const locale = await loadMomentLocalization()

		expect(locale).toEqual('de')
		expect(moment('2026-12-07').locale(locale).format('ddd')).toEqual('Mo.')
	})
})
