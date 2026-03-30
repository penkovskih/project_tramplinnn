<?php

namespace App\Services;

use App\Models\Opportunity;
use App\Models\User;

class MatchService
{
    public static function percent(User $user, Opportunity $opportunity): int
    {
        $required = self::requiredSkills($opportunity);
        if (empty($required) || empty($user->skills)) {
            return 0;
        }

        $userSkills = array_map('mb_strtolower', $user->skills);
        $reqSkills = array_map('mb_strtolower', $required);

        $matched = count(array_intersect($userSkills, $reqSkills));

        return (int) round(($matched / count($reqSkills)) * 100);
    }

    private static function requiredSkills(Opportunity $opportunity): array
    {
        $skills = $opportunity->required_skills ?? [];
        $tags = $opportunity->tags ?? [];

        $merged = array_unique(array_merge($skills, $tags));

        return array_values(array_filter($merged));
    }

    public static function computeForUser(User $user, $opportunities): array
    {
        $result = [];
        foreach ($opportunities as $opp) {
            $result[$opp->id] = self::percent($user, $opp);
        }
        return $result;
    }
}
