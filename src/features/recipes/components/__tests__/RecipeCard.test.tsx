import { fireEvent, render, screen } from '@testing-library/react-native';
import type { RecipeSummary } from '../../types';
import { RecipeCard } from '../RecipeCard';

const sampleRecipe: RecipeSummary = {
  mealId: 'local-sl-jaffna-crab-curry',
  title: 'Jaffna Crab Curry',
  thumbnailUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/64/Caril_de_caranguejo.jpg',
  category: 'Seafood',
  cuisine: 'Sri Lankan Tamil',
};

describe('RecipeCard', () => {
  it('navigates with strictly mealId when pressed', async () => {
    const onPress = jest.fn();

    await render(<RecipeCard recipe={sampleRecipe} onPress={onPress} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Open recipe: Jaffna Crab Curry' }));

    expect(onPress).toHaveBeenCalledTimes(1);
    expect(onPress).toHaveBeenCalledWith('local-sl-jaffna-crab-curry');
  });

  it('toggles favourite via sibling FavouriteButton without triggering card navigation', async () => {
    const onPress = jest.fn();
    const onToggleFavourite = jest.fn();

    await render(
      <RecipeCard
        recipe={sampleRecipe}
        onPress={onPress}
        isFavourite={false}
        onToggleFavourite={onToggleFavourite}
      />,
    );

    const favButton = screen.getByRole('button', {
      name: 'Add Jaffna Crab Curry to favourites',
    });
    await fireEvent.press(favButton);

    expect(onToggleFavourite).toHaveBeenCalledTimes(1);
    expect(onToggleFavourite).toHaveBeenCalledWith(sampleRecipe);
    expect(onPress).not.toHaveBeenCalled();
  });
});
